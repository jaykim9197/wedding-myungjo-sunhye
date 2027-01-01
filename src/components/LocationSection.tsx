import { Copy, MapPin, Phone } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { copyToClipboard } from '../lib/share';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface LocationSectionProps {
  onToast: (msg: string) => void;
}

export function LocationSection({ onToast }: LocationSectionProps) {
  const { location } = WEDDING;
  const hasVenue = Boolean(location.hallName && location.address);
  const hasCoords = Boolean(location.lat && location.lng);
  const encodedName = encodeURIComponent(location.hallName || location.address);

  const naverUrl = `https://map.naver.com/p/search/${encodedName}`;
  const kakaoUrl = `https://map.kakao.com/link/map/${encodedName},${location.lat},${location.lng}`;
  const tmapUrl = `https://apis.openapi.sk.com/tmap/app/routes?appKey=&name=${encodedName}&lon=${location.lng}&lat=${location.lat}`;

  const delta = 0.0045;
  const osmSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${location.lng - delta}%2C${location.lat - delta}%2C${location.lng + delta}%2C${location.lat + delta}&layer=mapnik&marker=${location.lat}%2C${location.lng}`;

  const handleCopyAddress = async () => {
    if (!location.address) return;
    const ok = await copyToClipboard(location.address);
    onToast(ok ? '주소가 복사되었습니다.' : '복사에 실패했습니다.');
  };

  return (
    <section id="location" className="section-block">
      <SectionHeader enLabel={location.enLabel} title={location.title} />

      <Reveal>
        <p className="location-hall">
          {hasVenue
            ? `${location.hallName} ${location.floorName}`.trim()
            : '예식장 추후 안내'}
        </p>

        {location.address ? (
          <div className="location-addr-row">
            <span>{location.address}</span>
            <button
              type="button"
              className="mini-copy-btn"
              onClick={handleCopyAddress}
            >
              <Copy size={11} />
              복사
            </button>
          </div>
        ) : (
          <div className="location-addr-row" style={{ marginBottom: 18 }}>
            <span className="tbd-badge">예식장 및 주소 확정 후 업데이트 예정</span>
          </div>
        )}

        {location.tel && (
          <a
            href={`tel:${location.tel.replace(/-/g, '')}`}
            className="location-tel"
          >
            <Phone
              size={12}
              style={{ verticalAlign: '-1px', marginRight: 4 }}
            />
            {location.tel}
          </a>
        )}
      </Reveal>

      <Reveal variant="photo" delay={100}>
        <div className="map-frame">
          {hasCoords ? (
            <iframe
              title={`${location.hallName} 위치 지도`}
              src={osmSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="map-placeholder">
              <MapPin size={24} strokeWidth={1.5} color="var(--color-emp-strong)" />
              <span>예식장 확정 시 지도와 내비게이션이 자동으로 연결됩니다.</span>
            </div>
          )}
        </div>

        <div className="nav-apps">
          {hasCoords ? (
            <>
              <a
                href={naverUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-app-btn"
              >
                <span className="nav-dot" style={{ background: '#03c75a' }} />
                네이버지도
              </a>
              <a
                href={kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-app-btn"
              >
                <span className="nav-dot" style={{ background: '#fee500' }} />
                카카오내비
              </a>
              <a
                href={tmapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-app-btn"
              >
                <span className="nav-dot" style={{ background: '#3662ff' }} />
                티맵
              </a>
            </>
          ) : (
            <>
              <button
                type="button"
                className="nav-app-btn"
                onClick={() => onToast('예식장 확정 후 길찾기가 연결됩니다.')}
              >
                <span className="nav-dot" style={{ background: '#03c75a' }} />
                네이버지도
              </button>
              <button
                type="button"
                className="nav-app-btn"
                onClick={() => onToast('예식장 확정 후 길찾기가 연결됩니다.')}
              >
                <span className="nav-dot" style={{ background: '#fee500' }} />
                카카오내비
              </button>
              <button
                type="button"
                className="nav-app-btn"
                onClick={() => onToast('예식장 확정 후 길찾기가 연결됩니다.')}
              >
                <span className="nav-dot" style={{ background: '#3662ff' }} />
                티맵
              </button>
            </>
          )}
        </div>
      </Reveal>

      {location.sketchMapUrl && (
        <Reveal variant="photo" delay={120} style={{ marginBottom: 24 }}>
          <img
            src={location.sketchMapUrl}
            alt="예식장 약도"
            style={{ borderRadius: 12, width: '100%' }}
            loading="lazy"
          />
        </Reveal>
      )}

      <Reveal delay={140} className="transport-list">
        {location.transports.map((item) => (
          <div key={item.title} className="transport-item">
            <h3 className="transport-title">{item.title}</h3>
            {item.lines.map((line, i) => (
              <p key={i} className="transport-line">
                {line}
              </p>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
