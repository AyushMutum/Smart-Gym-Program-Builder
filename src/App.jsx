import { useState, useEffect } from 'react';
import Header from './components/ui/Header';
import StepIndicator from './components/ui/StepIndicator';
import Step1Personal from './components/steps/Step1Personal';
import Step2Experience from './components/steps/Step2Experience';
import Step3Goals from './components/steps/Step3Goals';
import Step4Injuries from './components/steps/Step4Injuries';
import Step5Equipment from './components/steps/Step5Equipment';
import ProgramDisplay from './components/program/ProgramDisplay';
import { generateProgram } from './utils/generateProgram';
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

const DEFAULT_PROFILE = {
  age: 25,
  height: '',
  weight: '',
  sex: 'Male',
  experience: '',
  goal: '',
  injuries: [],
  equipment: [],
};

const STEPS = [Step1Personal, Step2Experience, Step3Goals, Step4Injuries, Step5Equipment];

function canAdvance(step, data) {
  if (step === 0) return data.height && data.weight && data.sex;
  if (step === 1) return !!data.experience;
  if (step === 2) return !!data.goal;
  if (step === 3) return true;
  if (step === 4) return data.equipment.length > 0;
  return true;
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [program, setProgram] = useState(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    document.documentElement.className = dark ? '' : 'light';
  }, [dark]);

  const StepComp = STEPS[step];

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    const result = generateProgram(profile);
    setProgram(result);
    setGenerating(false);
  };

  const handleReset = () => {
    setProgram(null);
    setStep(0);
    setProfile(DEFAULT_PROFILE);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Header dark={dark} onToggle={() => setDark(d => !d)} />

      <main style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px 80px' }}>
        {!program && !generating && (
          <>
            {step === 0 && (
              <div className="fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'rgba(108,99,255,0.12)',
                  border: '1px solid rgba(108,99,255,0.25)',
                  borderRadius: 20,
                  padding: '6px 16px',
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#a8a3ff',
                  marginBottom: 16,
                }}>
                  <Sparkles size={14} /> AI-Powered · 100% Personalized · Free
                </div>
                <h1 style={{
                  fontSize: 'clamp(32px, 5vw, 52px)',
                  fontWeight: 900,
                  color: 'var(--text)',
                  letterSpacing: '-1.5px',
                  lineHeight: 1.1,
                  marginBottom: 14,
                }}>
                  Your Perfect{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, #6c63ff, #ff6584)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>Gym Program</span>
                </h1>
                <p style={{
                  color: 'var(--muted)',
                  fontSize: 17,
                  maxWidth: 480,
                  margin: '0 auto',
                  lineHeight: 1.6,
                }}>
                  Answer 5 quick questions. Get a fully customized training program,
                  exercise database, volume analysis, and PDF export — in seconds.
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 28 }}>
                  {[
                    { n: '70+', label: 'Exercises' },
                    { n: '5', label: 'Split Types' },
                    { n: '∞', label: 'Combinations' },
                  ].map(s => (
                    <div key={s.label}>
                      <div style={{ fontWeight: 900, fontSize: 28, color: 'var(--accent)' }}>{s.n}</div>
                      <div style={{ color: 'var(--muted)', fontSize: 12, fontWeight: 600 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="step-card fade-up" style={{ animationDelay: '0.1s' }}>
                <StepIndicator current={step} />

                <div style={{ minHeight: 320 }}>
                  <StepComp data={profile} onChange={setProfile} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
                  <button
                    className="btn-secondary"
                    onClick={() => setStep(s => s - 1)}
                    disabled={step === 0}
                    style={{ opacity: step === 0 ? 0 : 1, pointerEvents: step === 0 ? 'none' : 'auto' }}
                  >
                    <ChevronLeft size={16} /> Back
                  </button>

                  {step < STEPS.length - 1 ? (
                    <button
                      className="btn-primary"
                      onClick={() => setStep(s => s + 1)}
                      disabled={!canAdvance(step, profile)}
                      style={{ opacity: canAdvance(step, profile) ? 1 : 0.4 }}
                    >
                      Continue <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      className="btn-primary"
                      onClick={handleGenerate}
                      disabled={!canAdvance(step, profile)}
                      style={{
                        opacity: canAdvance(step, profile) ? 1 : 0.4,
                        background: canAdvance(step, profile)
                          ? 'linear-gradient(135deg, #6c63ff, #ff6584)'
                          : undefined,
                        padding: '12px 32px',
                      }}
                    >
                      <Sparkles size={16} /> Generate My Program
                    </button>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {generating && <GeneratingScreen />}

        {program && !generating && (
          <ProgramDisplay program={program} profile={profile} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}

function GeneratingScreen() {
  const steps = [
    'Analyzing your profile...',
    'Selecting optimal split...',
    'Picking exercises...',
    'Calculating volume...',
    'Building progression plan...',
    'Finalizing your program...',
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => Math.min(i + 1, steps.length - 1)), 180);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: 32,
    }}>
      <div style={{ position: 'relative', width: 100, height: 100 }}>
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          border: '3px solid var(--border)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: '#6c63ff',
          borderRightColor: '#ff6584',
          animation: 'spin 0.8s linear infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32,
        }}>🏋️</div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontWeight: 800, fontSize: 22, color: 'var(--text)', marginBottom: 8 }}>
          Building Your Program
        </h2>
        <p style={{ color: 'var(--accent)', fontSize: 15, fontWeight: 600 }}>{steps[idx]}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 280 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            opacity: i <= idx ? 1 : 0.25,
            transition: 'opacity 0.3s',
          }}>
            <div style={{
              width: 18, height: 18,
              borderRadius: '50%',
              background: i < idx ? 'var(--accent)' : i === idx ? '#ff6584' : 'var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 9, color: '#fff', fontWeight: 800,
              flexShrink: 0,
              transition: 'background 0.3s',
            }}>
              {i < idx ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: 13, color: i <= idx ? 'var(--text)' : 'var(--muted)' }}>{s}</span>
          </div>
        ))}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
