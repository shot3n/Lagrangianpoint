import { BRIDE_FULLNAME, GROOM_FULLNAME } from "../../const"
import { LazyDiv } from "../lazyDiv"

const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`

// public/ 폴더에 넣은 증명사진 파일명/확장자에 맞춰주세요.
const GROOM_PORTRAIT_SRC = `${baseUrl}groom-id.png`
const BRIDE_PORTRAIT_SRC = `${baseUrl}bride-id.png`

export const CoupleInfo = () => {
  return (
    <LazyDiv className="card couple-info">
      <h2 className="english">Groom &amp; Bride</h2>

      <div className="break" />

      <div className="profile-grid">
        <div className="profile-card">
          <div className="id-photo-box">
            <img
              src={GROOM_PORTRAIT_SRC}
              alt={`${GROOM_FULLNAME} 증명사진`}
            />
          </div>
          <div className="profile-role">GROOM</div>
          <div className="profile-name">{GROOM_FULLNAME}</div>
          <div className="profile-desc">
            언약의 식을 함께 준비한 소중한 파트너
          </div>
        </div>

        <div className="profile-card">
          <div className="id-photo-box">
            <img
              src={BRIDE_PORTRAIT_SRC}
              alt={`${BRIDE_FULLNAME} 증명사진`}
            />
          </div>
          <div className="profile-role">BRIDE</div>
          <div className="profile-name">{BRIDE_FULLNAME}</div>
          <div className="profile-desc">
            따뜻한 순간을 함께 채워갈 소중한 파트너
          </div>
        </div>
      </div>
    </LazyDiv>
  )
}