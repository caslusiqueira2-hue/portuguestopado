import React, { useState, useEffect } from 'react';
import { X, Copy, CheckCircle2, QrCode, Loader2, AlertCircle, CreditCard, FileText, ExternalLink, ShieldCheck, Lock, Sparkles, KeyRound } from 'lucide-react';
import { supabase } from '../integrations/supabase/client.ts';

const ACCENT = "#00E599";
const INK = "#111827";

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
      console.error(err); setError('Erro de conexão ao servidor de pagamento.');
    } finally { setLoading(false); }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !name || !cpf) { setError('Preencha nome completo, e-mail e CPF.'); return; }
    if (method === 'CREDIT_CARD' && (!cardNumber || !cardHolder || !cardExpMonth || !cardExpYear || !cardCcv)) {
      setError('Preencha todos os dados do cartão de crédito.'); return;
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

  const planLabel = planType === 'completo' ? 'Plano Completo IFRN' : 'Plano Básico IFRN';
  const planPrice = planType === 'completo' ? '59,90' : '29,90';

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(17, 24, 39, 0.68)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      padding: 16, overflowY: 'auto', boxSizing: 'border-box',
    }}>
      <style>{`
        .neo-modal-card {
          animation: neoPop .25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes neoPop {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .neo-input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 10px;
          background: #FAF8F3;
          border: 2px solid ${INK};
          box-shadow: 2px 2px 0px ${INK};
          color: ${INK};
          font-size: 14px;
          font-weight: 600;
          outline: none;
          box-sizing: border-box;
          transition: all .15s ease;
          font-family: inherit;
        }
        .neo-input:focus {
          background: #FFFFFF;
          border-color: ${INK};
          box-shadow: 3px 3px 0px ${ACCENT};
        }
        .neo-label {
          display: block;
          color: ${INK};
          font-size: 12px;
          margin-bottom: 6px;
          font-weight: 800;
          letter-spacing: 0.3px;
          text-transform: uppercase;
        }
        .neo-tab-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          padding: 10px 8px;
          border-radius: 10px;
          border: 2px solid ${INK};
          cursor: pointer;
          font-weight: 800;
          font-size: 13px;
          transition: all .15s ease;
          font-family: inherit;
        }
        .neo-tab-btn.active {
          background: ${ACCENT};
          color: ${INK};
          box-shadow: 3px 3px 0px ${INK};
          transform: translate(-1px, -1px);
        }
        .neo-tab-btn.inactive {
          background: #FAF8F3;
          color: #4B5563;
          box-shadow: 2px 2px 0px ${INK};
        }
        .neo-tab-btn.inactive:hover {
          background: #FFFFFF;
          color: ${INK};
        }
        .neo-cta-btn {
          width: 100%;
          padding: 15px;
          border-radius: 12px;
          background: ${ACCENT};
          color: ${INK};
          font-weight: 900;
          font-size: 15px;
          border: 2.5px solid ${INK};
          box-shadow: 4px 4px 0px ${INK};
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all .15s ease;
          font-family: inherit;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }
        .neo-cta-btn:hover:not(:disabled) {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0px ${INK};
        }
        .neo-cta-btn:active:not(:disabled) {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0px ${INK};
        }
        .neo-cta-btn:disabled {
          opacity: 0.6;
          cursor: wait;
        }
        @media (max-width: 480px) {
          .pt-grid-2 { grid-template-columns: 1fr !important; }
          .pt-grid-3 { grid-template-columns: 1fr 1fr 1fr !important; }
          .neo-tab-hint { display: none !important; }
        }
      `}</style>

      <div className="neo-modal-card" style={{
        background: '#FFFFFF',
        border: `3px solid ${INK}`,
        borderRadius: 20,
        boxShadow: `8px 8px 0px ${INK}`,
        maxWidth: 500,
        width: '100%',
        position: 'relative',
        maxHeight: '94vh',
        overflowY: 'auto',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}>
        {/* Retro Window Header */}
        <div style={{
          background: '#FEF08A',
          borderBottom: `2.5px solid ${INK}`,
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444', border: '1px solid #111827' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B', border: '1px solid #111827' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981', border: '1px solid #111827' }} />
            </div>
            <span style={{
              fontFamily: 'ui-monospace, monospace',
              fontSize: 11,
              fontWeight: 800,
              color: INK,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginLeft: 4,
            }}>
              AURA_CHECKOUT_IFRN.exe
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Fechar"
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: '#FFFFFF',
              border: `2px solid ${INK}`,
              boxShadow: `2px 2px 0px ${INK}`,
              color: INK,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all .15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FECACA'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#FFFFFF'; }}
          >
            <X size={15} strokeWidth={2.5} />
          </button>
        </div>

        <div style={{ padding: 24 }}>
          {status === 'approved' ? (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <div style={{
                width: 76,
                height: 76,
                borderRadius: 20,
                background: '#D1FAE5',
                border: `3px solid ${INK}`,
                boxShadow: `5px 5px 0px ${INK}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 18px',
              }}>
                <CheckCircle2 size={42} color="#059669" strokeWidth={2.5} />
              </div>
              <h3 style={{ color: INK, fontSize: 24, fontWeight: 900, margin: '0 0 6px', letterSpacing: '-0.02em' }}>
                Pagamento Confirmado!
              </h3>
              <p style={{ color: '#4B5563', fontSize: 14, margin: '0 0 20px', lineHeight: 1.5, fontWeight: 500 }}>
                Seu acesso ao <span style={{ color: INK, fontWeight: 800, background: '#FEF08A', padding: '2px 6px', border: `1.5px solid ${INK}`, borderRadius: 6 }}>{planLabel}</span> já foi ativado no sistema!
              </p>

              {!session && (() => {
                const cpfDigits = (cpf || '').replace(/\D/g, '');
                const tempPass = cpfDigits.slice(0, 6) || '------';
                const copyText = (t) => navigator.clipboard?.writeText(t);
                return (
                  <div style={{
                    marginTop: 18,
                    textAlign: 'left',
                    background: '#FAF8F3',
                    border: `2.5px solid ${INK}`,
                    boxShadow: `4px 4px 0px ${INK}`,
                    borderRadius: 14,
                    padding: 18,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, borderBottom: `1.5px dashed ${INK}`, paddingBottom: 10 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: INK, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        <KeyRound size={15} color="#059669" /> Suas Credenciais de Acesso
                      </span>
                      <span style={{ background: '#D1FAE5', border: `1.5px solid ${INK}`, borderRadius: 6, padding: '2px 8px', fontSize: 10, fontWeight: 800, color: '#065F46' }}>
                        SALVE AGORA
                      </span>
                    </div>

                    <div style={{ marginBottom: 12 }}>
                      <p style={{ fontSize: 11, color: '#4B5563', margin: '0 0 4px', fontWeight: 800, textTransform: 'uppercase' }}>E-mail de Login</p>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13, color: INK, background: '#FFFFFF', padding: '10px 12px', borderRadius: 8, border: `2px solid ${INK}`, fontFamily: 'ui-monospace, monospace', fontWeight: 700 }}>{email}</div>
                        <button type="button" onClick={() => copyText(email)} style={{ flexShrink: 0, background: '#FAF8F3', border: `2px solid ${INK}`, boxShadow: `2px 2px 0px ${INK}`, color: INK, borderRadius: 8, padding: '0 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Copiar e-mail"><Copy size={14} /></button>
                      </div>
                    </div>

                    <div>
                      <p style={{ fontSize: 11, color: '#4B5563', margin: '0 0 4px', fontWeight: 800, textTransform: 'uppercase' }}>Senha provisória (6 primeiros dígitos do CPF)</p>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ flex: 1, fontSize: 17, color: '#059669', background: '#FFFFFF', padding: '10px 12px', borderRadius: 8, border: `2px solid ${INK}`, fontFamily: 'ui-monospace, monospace', letterSpacing: 4, fontWeight: 900, textAlign: 'center' }}>{tempPass}</div>
                        <button type="button" onClick={() => copyText(tempPass)} style={{ flexShrink: 0, background: '#FAF8F3', border: `2px solid ${INK}`, boxShadow: `2px 2px 0px ${INK}`, color: INK, borderRadius: 8, padding: '0 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Copiar senha"><Copy size={14} /></button>
                      </div>
                    </div>

                    <p style={{ fontSize: 11, color: '#6B7280', margin: '12px 0 0', textAlign: 'center', lineHeight: 1.5, fontWeight: 600 }}>
                      ⚠️ Anote ou tire um print. Você precisará trocar a senha no seu primeiro login.
                    </p>
                  </div>
                );
              })()}

              <a href="/auth" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                marginTop: 20, width: '100%', boxSizing: 'border-box',
                padding: '16px', borderRadius: 14, background: ACCENT, color: INK,
                fontWeight: 900, fontSize: 16, textDecoration: 'none',
                border: `2.5px solid ${INK}`, boxShadow: `4px 4px 0px ${INK}`,
                textTransform: 'uppercase', letterSpacing: 0.5,
              }}>
                Acessar Plataforma AURA →
              </a>
            </div>
          ) : step === 'checkout' && paymentData ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999,
                background: '#D1FAE5', border: `2px solid ${INK}`, boxShadow: `2px 2px 0px ${INK}`,
                marginBottom: 16,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#059669' }} />
                <span style={{ color: INK, fontSize: 11, fontWeight: 900, letterSpacing: 0.4, textTransform: 'uppercase' }}>Cobrança Ativa</span>
              </div>

              <h3 style={{ color: INK, fontSize: 22, fontWeight: 900, margin: '0 0 6px', letterSpacing: '-0.02em' }}>
                {method === 'PIX' && 'Escaneie o QR Code PIX'}
                {method === 'BOLETO' && 'Seu Boleto Bancário foi Gerado'}
                {method === 'CREDIT_CARD' && 'Processando Pagamento'}
              </h3>
              <p style={{ color: '#4B5563', fontSize: 14, marginBottom: 20, fontWeight: 600 }}>
                {planLabel} · <span style={{ color: INK, fontWeight: 900, background: '#FEF08A', padding: '2px 8px', borderRadius: 6, border: `1.5px solid ${INK}` }}>R$ {planPrice}</span>
              </p>

              {method === 'PIX' && paymentData.pix_qr_code_base64 && (
                <>
                  <div style={{
                    background: '#FFFFFF',
                    padding: 16,
                    borderRadius: 16,
                    border: `3px solid ${INK}`,
                    boxShadow: `5px 5px 0px ${INK}`,
                    display: 'inline-block',
                    marginBottom: 18,
                  }}>
                    <img src={`data:image/png;base64,${paymentData.pix_qr_code_base64}`} alt="QR Code PIX" style={{ width: 210, height: 210, display: 'block', margin: '0 auto' }} />
                  </div>

                  <div style={{
                    textAlign: 'left',
                    background: '#FAF8F3',
                    borderRadius: 14,
                    padding: 14,
                    border: `2px solid ${INK}`,
                    boxShadow: `3px 3px 0px ${INK}`,
                  }}>
                    <p style={{ fontSize: 11, color: INK, margin: '0 0 8px', fontWeight: 900, letterSpacing: 0.5, textTransform: 'uppercase' }}>
                      Código PIX Copia e Cola:
                    </p>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <div style={{
                        flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        fontSize: 12, color: INK, background: '#FFFFFF', padding: '10px 12px', borderRadius: 8,
                        border: `2px solid ${INK}`, fontFamily: 'ui-monospace, monospace', fontWeight: 600,
                      }}>
                        {paymentData.pix_payload}
                      </div>
                      <button
                        onClick={copyPix}
                        style={{
                          flexShrink: 0,
                          background: copied ? ACCENT : '#FAF8F3',
                          border: `2px solid ${INK}`,
                          boxShadow: `2px 2px 0px ${INK}`,
                          color: INK,
                          borderRadius: 8,
                          padding: '0 16px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontWeight: 800,
                          fontSize: 13,
                          transition: 'all .15s ease',
                        }}
                      >
                        {copied ? <><CheckCircle2 size={15} color="#059669" /> Copiado</> : <><Copy size={15} /> Copiar</>}
                      </button>
                    </div>
                  </div>

                  <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
                    <span className="animate-pulse" style={{ width: 10, height: 10, borderRadius: '50%', background: '#059669' }} />
                    <span style={{ fontSize: 13, color: '#4B5563', fontWeight: 700 }}>Aguardando confirmação bancária instantânea…</span>
                  </div>
                </>
              )}

              {method === 'BOLETO' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {paymentData.bank_slip_url && (
                    <a
                      href={paymentData.bank_slip_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-cta-btn"
                      style={{ textDecoration: 'none' }}
                    >
                      <FileText size={18} /> Visualizar / Imprimir Boleto
                    </a>
                  )}
                  {paymentData.invoice_url && (
                    <a
                      href={paymentData.invoice_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                        padding: '13px', borderRadius: 12, background: '#FAF8F3', border: `2px solid ${INK}`,
                        boxShadow: `3px 3px 0px ${INK}`, color: INK, fontWeight: 800, textDecoration: 'none', fontSize: 14,
                      }}
                    >
                      <ExternalLink size={16} /> Abrir Fatura Completa Online
                    </a>
                  )}
                  <div style={{ background: '#FEF08A', border: `2px solid ${INK}`, borderRadius: 10, padding: 12, marginTop: 8 }}>
                    <p style={{ color: INK, fontSize: 12, margin: 0, lineHeight: 1.5, fontWeight: 700 }}>
                      📅 Vencimento do Boleto: {paymentData.due_date || 'Em 3 dias'}<br />
                      A liberação do login ocorre automaticamente após a compensação bancária (1 a 2 dias úteis).
                    </p>
                  </div>
                </div>
              )}

              {method === 'CREDIT_CARD' && (
                <div style={{ padding: '28px 0', textAlign: 'center' }}>
                  <Loader2 size={40} color="#059669" className="animate-spin" style={{ margin: '0 auto 16px', display: 'block' }} />
                  <p style={{ color: INK, fontSize: 15, fontWeight: 800 }}>Confirmando transação com a operadora…</p>
                  <p style={{ color: '#6B7280', fontSize: 13, marginTop: 4 }}>Status atual: {paymentData.status}</p>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <span style={{
                  display: 'inline-block',
                  background: '#FEF08A',
                  border: `2px solid ${INK}`,
                  boxShadow: `2px 2px 0px ${INK}`,
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: 11,
                  fontWeight: 900,
                  color: INK,
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}>
                  Inscrição Segura
                </span>
                <h3 style={{ color: INK, fontSize: 24, fontWeight: 900, margin: '0 0 6px', letterSpacing: '-0.02em' }}>
                  Finalizar Acesso
                </h3>
                <p style={{ color: '#4B5563', fontSize: 14, margin: 0, fontWeight: 600 }}>
                  {planLabel} · <span style={{ color: INK, fontWeight: 900, background: ACCENT, padding: '2px 8px', borderRadius: 6, border: `1.5px solid ${INK}` }}>R$ {planPrice}</span>
                </p>
              </div>

              {/* Payment Method Selector */}
              <div style={{
                display: 'flex', gap: 8, marginBottom: 20, padding: 6,
                background: '#FAF8F3', borderRadius: 14, border: `2px solid ${INK}`,
                boxShadow: `3px 3px 0px ${INK}`,
              }}>
                {METHODS.map(m => {
                  const Icon = m.icon;
                  const active = method === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMethod(m.key)}
                      className={`neo-tab-btn ${active ? 'active' : 'inactive'}`}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Icon size={15} strokeWidth={2.5} /> {m.label}
                      </span>
                      <span className="neo-tab-hint" style={{ fontSize: 10, fontWeight: 700, opacity: active ? 0.9 : 0.7 }}>
                        {m.hint}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div>
                  <label className="neo-label">Nome Completo</label>
                  <input className="neo-input" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Lucas Silva" required />
                </div>
                <div>
                  <label className="neo-label">CPF (Apenas números)</label>
                  <input className="neo-input" value={cpf} onChange={e => setCpf(e.target.value)} placeholder="000.000.000-00" required />
                </div>
                <div>
                  <label className="neo-label">E-mail para Acesso</label>
                  <input type="email" className="neo-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required />
                </div>
                <div>
                  <label className="neo-label">WhatsApp / Telefone</label>
                  <input className="neo-input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(84) 90000-0000" />
                </div>
              </div>

              {method === 'CREDIT_CARD' && (
                <div style={{
                  marginTop: 16, paddingTop: 16, borderTop: `2px dashed ${INK}`,
                  background: '#FAF8F3', padding: 14, borderRadius: 12, border: `2px solid ${INK}`,
                  boxShadow: `3px 3px 0px ${INK}`, marginBottom: 12,
                }}>
                  <p style={{ color: INK, fontSize: 12, fontWeight: 900, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Lock size={14} color="#059669" /> Dados do Cartão de Crédito
                  </p>
                  <div style={{ marginBottom: 12 }}>
                    <label className="neo-label">Número do Cartão</label>
                    <input className="neo-input" value={cardNumber} onChange={e => setCardNumber(e.target.value)} placeholder="0000 0000 0000 0000" required />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label className="neo-label">Nome impresso no Cartão</label>
                    <input className="neo-input" value={cardHolder} onChange={e => setCardHolder(e.target.value)} placeholder="Como está no cartão" required />
                  </div>
                  <div className="pt-grid-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
                    <div>
                      <label className="neo-label">Mês (MM)</label>
                      <input className="neo-input" value={cardExpMonth} onChange={e => setCardExpMonth(e.target.value)} placeholder="MM" maxLength={2} required />
                    </div>
                    <div>
                      <label className="neo-label">Ano (AAAA)</label>
                      <input className="neo-input" value={cardExpYear} onChange={e => setCardExpYear(e.target.value)} placeholder="AAAA" maxLength={4} required />
                    </div>
                    <div>
                      <label className="neo-label">CVV</label>
                      <input className="neo-input" value={cardCcv} onChange={e => setCardCcv(e.target.value)} placeholder="000" maxLength={4} required />
                    </div>
                  </div>
                  <div className="pt-grid-2" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
                    <div>
                      <label className="neo-label">CEP</label>
                      <input className="neo-input" value={zip} onChange={e => setZip(e.target.value)} placeholder="00000-000" required />
                    </div>
                    <div>
                      <label className="neo-label">Número Residencial</label>
                      <input className="neo-input" value={address.number} onChange={e => setAddress({ number: e.target.value })} placeholder="123" required />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div style={{
                  marginTop: 14, padding: '12px 14px', borderRadius: 10,
                  background: '#FEE2E2', border: `2px solid ${INK}`, boxShadow: `2px 2px 0px ${INK}`,
                  color: '#991B1B', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <AlertCircle size={16} strokeWidth={2.5} /> {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="neo-cta-btn" style={{ marginTop: 18 }}>
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" /> Gerando Pagamento…</>
                ) : (
                  <>Pagar com {METHODS.find(m => m.key === method).label} · R$ {planPrice} →</>
                )}
              </button>

              <div style={{
                marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: 8, color: '#6B7280', fontSize: 12, fontWeight: 700,
              }}>
                <ShieldCheck size={16} color="#059669" /> Pagamento 100% criptografado e seguro via Asaas
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
