import React, { useState, useEffect } from 'react';
import { X, Copy, CheckCircle2, QrCode, Loader2, AlertCircle, CreditCard, FileText, ExternalLink, ShieldCheck, Lock } from 'lucide-react';
import { supabase } from '../integrations/supabase/client.ts';

const ACCENT = "#10B981";
const ACCENT_GLOW = "rgba(16, 185, 129, 0.35)";

const METHODS = [
  { key: 'PIX', label: 'PIX', icon: QrCode, hint: 'Aprovação imediata' },
  { key: 'CREDIT_CARD', label: 'Cartão', icon: CreditCard, hint: 'Em até 12x' },
  { key: 'BOLETO', label: 'Boleto', icon: FileText, hint: '1-2 dias úteis' },
];

export default function PixCheckoutModal({ isOpen, onClose, planType, session, onPaymentSuccess }) {
  const [loading, setLoading] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('pending');
  const [method, setMethod] = useState('PIX');

  const [email, setEmail] = useState(session?.user?.email || '');
  const [name, setName] = useState(session?.user?.user_metadata?.full_name || '');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');

  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpMonth, setCardExpMonth] = useState('');
  const [cardExpYear, setCardExpYear] = useState('');
  const [cardCcv, setCardCcv] = useState('');
  const [zip, setZip] = useState('');
  const [address, setAddress] = useState({ number: '' });

  const [step, setStep] = useState('form');

  useEffect(() => {
    if (!isOpen) {
      setStep('form'); setPaymentData(null); setError(null);
      setStatus('pending'); setLoading(false);
    }
  }, [isOpen]);

  useEffect(() => {
    let interval;
    if (paymentData?.id && status === 'pending' && method !== 'CREDIT_CARD') {
      interval = setInterval(checkPaymentStatus, 5000);
    }
    return () => clearInterval(interval);
  }, [paymentData, status, method]);

  const checkPaymentStatus = async () => {
    try {
      const { data } = await supabase
        .from('payments').select('status')
        .eq('asaas_payment_id', paymentData.id).maybeSingle();
      const s = (data?.status || '').toUpperCase();
      if (['CONFIRMED', 'RECEIVED', 'RECEIVED_IN_CASH'].includes(s)) {
        setStatus('approved');
        setTimeout(() => onPaymentSuccess?.(), 2000);
      }
    } catch (err) { console.error(err); }
  };

  const createPayment = async () => {
    setLoading(true); setError(null);
    try {
      const { data: { session: cur } } = await supabase.auth.getSession();
      const payload = {
        planType, method,
        userId: cur?.user?.id || null,
        userEmail: cur?.user?.email || email,
        userName: name,
        userCpf: cpf,
        userPhone: phone,
      };
      if (method === 'CREDIT_CARD') {
        payload.creditCard = {
          holderName: cardHolder,
          number: cardNumber.replace(/\s+/g, ''),
          expiryMonth: cardExpMonth.padStart(2, '0'),
          expiryYear: cardExpYear.length === 2 ? `20${cardExpYear}` : cardExpYear,
          ccv: cardCcv,
        };
        payload.creditCardHolderInfo = {
          name, email, cpfCnpj: cpf.replace(/\D/g, ''),
          postalCode: zip.replace(/\D/g, ''),
          addressNumber: address.number || 'S/N',
          phone: phone.replace(/\D/g, ''),
        };
      }

      const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/asaas-create-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': cur?.access_token ? `Bearer ${cur.access_token}` : `Bearer ${anonKey}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Erro ao gerar cobrança'); return; }
      setPaymentData(data);
      setStep('checkout');
      if (method === 'CREDIT_CARD' && ['CONFIRMED', 'RECEIVED'].includes(String(data.status || '').toUpperCase())) {
        setStatus('approved');
        setTimeout(() => onPaymentSuccess?.(), 2000);
      }
    } catch (err) {
      console.error(err); setError('Erro de conexão.');
    } finally { setLoading(false); }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !name || !cpf) { setError('Preencha nome, e-mail e CPF.'); return; }
    if (method === 'CREDIT_CARD' && (!cardNumber || !cardHolder || !cardExpMonth || !cardExpYear || !cardCcv)) {
      setError('Preencha os dados do cartão.'); return;
    }
    createPayment();
  };

  const copyPix = () => {
    if (paymentData?.pix_payload) {
      navigator.clipboard.writeText(paymentData.pix_payload);
      setCopied(true); setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isOpen) return null;

  const planLabel = planType === 'completo' ? 'Plano Completo' : 'Plano Básico';
  const planPrice = planType === 'completo' ? '59,90' : '29,90';

  const input = {
    width: '100%', padding: '13px 14px', borderRadius: 10,
    background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)',
    color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
    transition: 'border-color .15s, background .15s',
  };
  const label = { display: 'block', color: 'rgba(255,255,255,0.55)', fontSize: 12, marginBottom: 6, fontWeight: 600, letterSpacing: 0.2 };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(5, 8, 14, 0.78)', backdropFilter: 'blur(10px)',
      padding: 12, overflowY: 'auto', boxSizing: 'border-box',
    }}>
      <style>{`
        .pt-modal-card{animation:ptIn .25s cubic-bezier(.2,.8,.2,1)}
        @keyframes ptIn{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}
        .pt-input:focus{border-color:${ACCENT}!important;background:rgba(0,0,0,.5)!important}
        .pt-cta:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 12px 30px ${ACCENT_GLOW}}
        .pt-cta{transition:transform .15s, box-shadow .15s}
        .pt-tab{transition:all .18s}
        .pt-tab:hover{color:#fff}
        @media (max-width: 480px){
          .pt-grid-2{grid-template-columns:1fr!important}
          .pt-grid-3{grid-template-columns:1fr 1fr 1fr!important}
          .pt-tab-hint{display:none!important}
        }
      `}</style>

      <div className="pt-modal-card" style={{
        background: 'linear-gradient(180deg, #16181d 0%, #0e1014 100%)',
        border: `1px solid ${status === 'approved' ? ACCENT : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 20, padding: 24, maxWidth: 480, width: '100%',
        position: 'relative', boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.02) inset',
        maxHeight: '92vh', overflowY: 'auto', boxSizing: 'border-box',
      }}>
        <button onClick={onClose} aria-label="Fechar" style={{
          position: 'absolute', top: 14, right: 14, width: 32, height: 32, borderRadius: 8,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          color: 'rgba(255,255,255,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><X size={16} /></button>

        {status === 'approved' ? (
          <div style={{ padding: '24px 4px', textAlign: 'center' }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: `radial-gradient(circle, ${ACCENT_GLOW} 0%, transparent 70%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px',
            }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={30} color="#000" strokeWidth={2.5} />
              </div>
            </div>
            <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 800, margin: 0 }}>Pagamento Confirmado!</h3>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, marginTop: 8, lineHeight: 1.5 }}>
              Acesso ao <span style={{ color: '#fff', fontWeight: 700 }}>{planLabel}</span> liberado.
            </p>

            {!session && (() => {
              const cpfDigits = (cpf || '').replace(/\D/g, '');
              const tempPass = cpfDigits.slice(0, 6) || '------';
              const copyText = (t) => navigator.clipboard?.writeText(t);
              return (
                <div style={{ marginTop: 18, textAlign: 'left', background: 'rgba(16,185,129,0.06)', border: `1px solid ${ACCENT}55`, borderRadius: 14, padding: 16 }}>
                  <p style={{ color: ACCENT, fontSize: 11, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase', margin: '0 0 12px', textAlign: 'center' }}>🔑 Suas credenciais de acesso</p>

                  <div style={{ marginBottom: 10 }}>
                    <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', margin: '0 0 4px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>E-mail / Login</p>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13, color: '#fff', background: 'rgba(0,0,0,0.4)', padding: '10px 12px', borderRadius: 8, fontFamily: 'ui-monospace, monospace' }}>{email}</div>
                      <button type="button" onClick={() => copyText(email)} style={{ flexShrink: 0, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: 8, padding: '0 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Copy size={14} /></button>
                    </div>
                  </div>

                  <div>
                    <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', margin: '0 0 4px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>Senha provisória (6 primeiros dígitos do CPF)</p>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <div style={{ flex: 1, fontSize: 18, color: ACCENT, background: 'rgba(0,0,0,0.4)', padding: '10px 12px', borderRadius: 8, fontFamily: 'ui-monospace, monospace', letterSpacing: 4, fontWeight: 800, textAlign: 'center' }}>{tempPass}</div>
                      <button type="button" onClick={() => copyText(tempPass)} style={{ flexShrink: 0, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: 8, padding: '0 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Copy size={14} /></button>
                    </div>
                  </div>

                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', margin: '12px 0 0', textAlign: 'center', lineHeight: 1.5 }}>
                    ⚠️ Anote ou tire um print. Você precisará trocar a senha no primeiro acesso.
                  </p>
                </div>
              );
            })()}

            <a href="/auth" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              marginTop: 16, width: '100%', boxSizing: 'border-box',
              padding: '14px', borderRadius: 12, background: ACCENT, color: '#000',
              fontWeight: 800, fontSize: 15, textDecoration: 'none',
              boxShadow: `0 10px 28px ${ACCENT_GLOW}`,
            }}>
              Acessar minha conta →
            </a>
          </div>
        ) : step === 'checkout' && paymentData ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', marginBottom: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT }} />
              <span style={{ color: ACCENT, fontSize: 11, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase' }}>Cobrança gerada</span>
            </div>
            <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 800, margin: '0 0 4px' }}>
              {method === 'PIX' && 'Escaneie o QR Code'}
              {method === 'BOLETO' && 'Seu boleto está pronto'}
              {method === 'CREDIT_CARD' && 'Processando pagamento'}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginBottom: 22 }}>
              {planLabel} · <span style={{ color: '#fff', fontWeight: 700 }}>R$ {planPrice}</span>
            </p>

            {method === 'PIX' && paymentData.pix_qr_code_base64 && (
              <>
                <div style={{ background: '#fff', padding: 14, borderRadius: 16, display: 'inline-block', marginBottom: 18, boxShadow: `0 0 0 1px rgba(255,255,255,0.08), 0 10px 30px ${ACCENT_GLOW}` }}>
                  <img src={`data:image/png;base64,${paymentData.pix_qr_code_base64}`} alt="QR Code PIX" style={{ width: 200, height: 200, display: 'block' }} />
                </div>
                <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.025)', borderRadius: 12, padding: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
                  <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', margin: '0 0 8px', fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}>PIX Copia e cola</p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 12, color: 'rgba(255,255,255,0.85)', background: 'rgba(0,0,0,0.35)', padding: '10px 12px', borderRadius: 8, fontFamily: 'ui-monospace, monospace' }}>{paymentData.pix_payload}</div>
                    <button onClick={copyPix} style={{ flexShrink: 0, background: copied ? ACCENT : 'rgba(255,255,255,0.06)', border: `1px solid ${copied ? ACCENT : 'rgba(255,255,255,0.1)'}`, color: copied ? '#000' : '#fff', borderRadius: 8, padding: '0 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13 }}>
                      {copied ? <><CheckCircle2 size={15} /> Copiado</> : <><Copy size={15} /> Copiar</>}
                    </button>
                  </div>
                </div>
                <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
                  <span className="animate-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Aguardando confirmação do pagamento…</span>
                </div>
              </>
            )}

            {method === 'BOLETO' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {paymentData.bank_slip_url && (
                  <a href={paymentData.bank_slip_url} target="_blank" rel="noopener noreferrer" className="pt-cta" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px', borderRadius: 12, background: ACCENT, color: '#000', fontWeight: 800, textDecoration: 'none', fontSize: 15 }}>
                    <FileText size={18} /> Visualizar / Imprimir Boleto
                  </a>
                )}
                {paymentData.invoice_url && (
                  <a href={paymentData.invoice_url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}>
                    <ExternalLink size={15} /> Abrir Fatura Online
                  </a>
                )}
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 6, lineHeight: 1.5 }}>Vencimento: {paymentData.due_date}<br/>Acesso liberado automaticamente após compensação (1-2 dias úteis).</p>
              </div>
            )}

            {method === 'CREDIT_CARD' && (
              <div style={{ padding: '24px 0' }}>
                <Loader2 size={36} color={ACCENT} className="animate-spin" style={{ margin: '0 auto 14px', display: 'block' }} />
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>Status: {paymentData.status}</p>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            <div style={{ textAlign: 'center', marginBottom: 18 }}>
              <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 800, margin: '0 0 6px' }}>Finalizar Compra</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: 0 }}>
                {planLabel} · <span style={{ color: ACCENT, fontWeight: 800 }}>R$ {planPrice}</span>
              </p>
            </div>

            <div style={{ display: 'flex', gap: 6, marginBottom: 18, padding: 4, background: 'rgba(0,0,0,0.4)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.04)' }}>
              {METHODS.map(m => {
                const Icon = m.icon;
                const active = method === m.key;
                return (
                  <button key={m.key} type="button" onClick={() => setMethod(m.key)} className="pt-tab" style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
                    padding: '10px 6px', borderRadius: 8,
                    background: active ? ACCENT : 'transparent',
                    color: active ? '#000' : 'rgba(255,255,255,0.6)',
                    border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13,
                    boxShadow: active ? `0 4px 14px ${ACCENT_GLOW}` : 'none',
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon size={14} /> {m.label}</span>
                    <span className="pt-tab-hint" style={{ fontSize: 10, fontWeight: 600, opacity: active ? 0.7 : 0.5 }}>{m.hint}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              <div><label style={label}>Nome completo</label><input className="pt-input" style={input} value={name} onChange={e => setName(e.target.value)} required /></div>
              <div><label style={label}>CPF</label><input className="pt-input" style={input} value={cpf} onChange={e => setCpf(e.target.value)} placeholder="000.000.000-00" required /></div>
              <div><label style={label}>E-mail</label><input type="email" className="pt-input" style={input} value={email} onChange={e => setEmail(e.target.value)} required /></div>
              <div><label style={label}>Telefone</label><input className="pt-input" style={input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="(00) 00000-0000" /></div>
            </div>

            {method === 'CREDIT_CARD' && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px dashed rgba(255,255,255,0.08)' }}>
                <p style={{ color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Lock size={12} /> Dados do Cartão
                </p>
                <div style={{ marginBottom: 12 }}><label style={label}>Número do cartão</label><input className="pt-input" style={input} value={cardNumber} onChange={e => setCardNumber(e.target.value)} placeholder="0000 0000 0000 0000" required /></div>
                <div style={{ marginBottom: 12 }}><label style={label}>Nome impresso</label><input className="pt-input" style={input} value={cardHolder} onChange={e => setCardHolder(e.target.value)} required /></div>
                <div className="pt-grid-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
                  <div><label style={label}>Mês</label><input className="pt-input" style={input} value={cardExpMonth} onChange={e => setCardExpMonth(e.target.value)} placeholder="MM" required /></div>
                  <div><label style={label}>Ano</label><input className="pt-input" style={input} value={cardExpYear} onChange={e => setCardExpYear(e.target.value)} placeholder="AAAA" required /></div>
                  <div><label style={label}>CVV</label><input className="pt-input" style={input} value={cardCcv} onChange={e => setCardCcv(e.target.value)} placeholder="000" required /></div>
                </div>
                <div className="pt-grid-2" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
                  <div><label style={label}>CEP</label><input className="pt-input" style={input} value={zip} onChange={e => setZip(e.target.value)} placeholder="00000-000" required /></div>
                  <div><label style={label}>Número</label><input className="pt-input" style={input} value={address.number} onChange={e => setAddress({ number: e.target.value })} required /></div>
                </div>
              </div>
            )}

            {error && (
              <div style={{ marginTop: 14, padding: '10px 12px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={15} /> {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="pt-cta" style={{
              marginTop: 18, width: '100%', padding: '15px', borderRadius: 12,
              background: loading ? 'rgba(16,185,129,0.5)' : `linear-gradient(180deg, #14d399 0%, ${ACCENT} 100%)`,
              color: '#000', fontWeight: 800, fontSize: 15, border: 'none',
              cursor: loading ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              boxShadow: `0 8px 24px ${ACCENT_GLOW}`,
            }}>
              {loading ? <><Loader2 size={18} className="animate-spin" /> Processando…</> : <>Pagar com {METHODS.find(m => m.key === method).label} · R$ {planPrice}</>}
            </button>

            <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'rgba(255,255,255,0.35)', fontSize: 11 }}>
              <ShieldCheck size={13} /> Pagamento processado com segurança via Asaas
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
