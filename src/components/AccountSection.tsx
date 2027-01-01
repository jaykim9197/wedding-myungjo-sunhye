import { useState } from 'react';
import { ChevronDown, Copy } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { copyToClipboard } from '../lib/share';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface AccountSectionProps {
  onToast: (msg: string) => void;
}

export function AccountSection({ onToast }: AccountSectionProps) {
  const { accounts } = WEDDING;
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggle = (side: string) => {
    setOpenGroups((prev) => ({ ...prev, [side]: !prev[side] }));
  };

  const handleCopy = async (bank: string, number: string, holder: string) => {
    if (!number) {
      onToast('계좌번호가 추후 등록될 예정입니다.');
      return;
    }
    const ok = await copyToClipboard(`${bank} ${number}`.trim());
    onToast(
      ok
        ? `${holder}님 계좌번호가 복사되었습니다.`
        : '계좌번호 복사에 실패했습니다.'
    );
  };

  return (
    <section id="account" className="section-block section-block--tight">
      <SectionHeader
        enLabel={accounts.enLabel}
        title={accounts.title}
        subtitle={accounts.description}
      />

      <Reveal className="accordion-list">
        {accounts.groups.map((group) => {
          const isOpen = Boolean(openGroups[group.side]);
          return (
            <div key={group.side} className="accordion-card">
              <button
                type="button"
                className="accordion-trigger"
                onClick={() => toggle(group.side)}
                aria-expanded={isOpen}
              >
                <span>{group.title}</span>
                <ChevronDown
                  size={17}
                  style={{
                    color: 'var(--color-emp-btn)',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease',
                  }}
                />
              </button>

              {isOpen && (
                <div className="accordion-body">
                  {group.accounts.map((acc) => {
                    const hasNumber = Boolean(acc.bank || acc.number);
                    return (
                      <div key={acc.role + acc.holder} className="account-row">
                        <div>
                          <div className="account-role">{acc.role}</div>
                          <div className="account-bank">
                            {hasNumber
                              ? `${acc.bank} ${acc.number}`.trim()
                              : '계좌번호 추후 안내'}
                          </div>
                          <div className="account-holder">
                            예금주 {acc.holder}
                          </div>
                        </div>
                        {hasNumber ? (
                          <button
                            type="button"
                            className="mini-copy-btn"
                            onClick={() =>
                              handleCopy(acc.bank, acc.number, acc.holder)
                            }
                          >
                            <Copy size={12} />
                            복사
                          </button>
                        ) : (
                          <span
                            style={{
                              fontSize: 11.5,
                              color: 'var(--color-text-subtle)',
                            }}
                          >
                            등록 예정
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
