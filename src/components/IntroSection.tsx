import { useState } from 'react';
import { Phone, MessageSquare, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { PhotoSlot } from './PhotoSlot';

export function IntroSection() {
  const [contactOpen, setContactOpen] = useState(false);
  const { intro, groom, bride } = WEDDING;

  const contacts = [
    {
      group: '신랑측',
      items: [
        { role: '신랑', name: groom.fullName, phone: groom.phone },
        { role: '신랑 아버지', name: groom.father.name, phone: groom.father.phone },
        { role: '신랑 어머니', name: groom.mother.name, phone: groom.mother.phone },
      ],
    },
    {
      group: '신부측',
      items: [
        { role: '신부', name: bride.fullName, phone: bride.phone },
        { role: '신부 아버지', name: bride.father.name, phone: bride.father.phone },
        { role: '신부 어머니', name: bride.mother.name, phone: bride.mother.phone },
      ],
    },
  ];

  return (
    <section id="intro" className="section-block">
      <SectionHeader enLabel={intro.enLabel} title={intro.title} />

      <Reveal delay={100}>
        <div className="intro-poem">
          {intro.lines.map((line, idx) => {
            if (!line) return <p key={idx}>&nbsp;</p>;
            const highlight = intro.highlightFirstCharLines.includes(idx);
            return (
              <p key={idx}>
                {highlight ? (
                  <>
                    <span className="intro-first-char">{line[0]}</span>
                    {line.slice(1)}
                  </>
                ) : (
                  line
                )}
              </p>
            );
          })}
        </div>
      </Reveal>

      <Reveal variant="photo" delay={140} className="intro-photo-frame">
        <PhotoSlot
          src={intro.photo}
          alt="인사말 웨딩 사진"
          label="INVITATION PHOTO"
        />
      </Reveal>

      <Reveal delay={100}>
        <div className="parents-block">
          <div className="parents-row">
            <span>
              {groom.father.deceased ? '故 ' : ''}
              {groom.father.name} · {groom.mother.deceased ? '故 ' : ''}
              {groom.mother.name}
            </span>
            <span className="parents-relation">의 {groom.orderLabel}</span>
            <span className="parents-child">{groom.givenName}</span>
          </div>
          <div className="parents-row">
            <span>
              {bride.father.deceased ? '故 ' : ''}
              {bride.father.name} · {bride.mother.deceased ? '故 ' : ''}
              {bride.mother.name}
            </span>
            <span className="parents-relation">의 {bride.orderLabel}</span>
            <span className="parents-child">{bride.givenName}</span>
          </div>
        </div>

        <button
          type="button"
          className="soft-btn"
          onClick={() => setContactOpen(true)}
        >
          <Phone size={15} />
          연락하기
        </button>
      </Reveal>

      {contactOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setContactOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="혼주 및 신랑신부 연락처"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>연락하기</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setContactOpen(false)}
                aria-label="닫기"
              >
                <X size={20} />
              </button>
            </div>
            {contacts.map((section) => (
              <div key={section.group} style={{ marginBottom: 18 }}>
                <p
                  style={{
                    fontSize: 12.5,
                    color: 'var(--color-emp-strong)',
                    fontWeight: 700,
                    margin: '0 0 8px',
                  }}
                >
                  {section.group}
                </p>
                {section.items.map((person) => (
                  <div
                    key={person.role + person.name}
                    className="account-row"
                    style={{ padding: '10px 0' }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: 11.5,
                          color: 'var(--color-text-subtle)',
                          marginRight: 8,
                        }}
                      >
                        {person.role}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>
                        {person.name}
                      </span>
                    </div>
                    {person.phone ? (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <a
                          href={`tel:${person.phone.replace(/-/g, '')}`}
                          className="mini-copy-btn"
                          aria-label={`${person.name} 전화하기`}
                        >
                          <Phone size={13} />
                          전화
                        </a>
                        <a
                          href={`sms:${person.phone.replace(/-/g, '')}`}
                          className="mini-copy-btn"
                          aria-label={`${person.name} 문자하기`}
                        >
                          <MessageSquare size={13} />
                          문자
                        </a>
                      </div>
                    ) : (
                      <span
                        style={{
                          fontSize: 11.5,
                          color: 'var(--color-text-subtle)',
                        }}
                      >
                        추후 등록 예정
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
