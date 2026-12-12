import { Cover } from "./component/cover"
import "./App.scss"
import { BGEffect } from "./component/bgEffect"
import { Invitation } from "./component/invitation"
import { Gallery } from "./component/gallery"
import { CoupleInfo } from "./component/coupleInfo"
import { Calendar } from "./component/calendar"
import { ScheduleReservation } from "./component/reservation"
import { GuestBook } from "./component/guestbook"
import { LazyDiv } from "./component/lazyDiv"
import { STATIC_ONLY } from "./env"


const LOGO_IMAGE_SRC = `${import.meta.env.BASE_URL}logo.png`

function App() {
  return (
    <div className="background">
      {/* 배경 애니메이션 효과 (유성우) */}
      <BGEffect />

      <div className="card-view">
        {/* 흰색 카드 위 로고 영역 */}
        <header className="top-logo-header">
          <img src={LOGO_IMAGE_SRC} alt="로고" className="top-logo-img" />
        </header>

        {/* 1. 사진, 초대글 */}
        <LazyDiv className="card-group">
          <Cover />
          <Invitation />
        </LazyDiv>

        {/* 2. 갤러리, 신랑신부 소개 */}
        <LazyDiv className="card-group">
          <Gallery />
          <CoupleInfo />
        </LazyDiv>

        {/* 3. 캘린더, 식진행순서 / 자리예약 */}
        <LazyDiv className="card-group">
          <Calendar />
          <ScheduleReservation />
        </LazyDiv>

        {/* 4. 방명록 */}
        {!STATIC_ONLY && (
          <LazyDiv className="card-group">
            <GuestBook />
          </LazyDiv>
        )}
      </div>
    </div>
  )
}

export default App