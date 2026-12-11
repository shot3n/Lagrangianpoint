import { Button } from "../button"
import { LazyDiv } from "../lazyDiv"
import { SERVER_URL } from "../../env"
import { useEffect, useState } from "react"

const RESERVATION_API_URL =
  SERVER_URL ||
  "https://script.google.com/macros/s/AKfycbx9hVVSIT_gw3CqnRw3MVyVLmnlnvA3Sv7UuaIBgfLYImwbGb3KbVjCS_1pgjxtK6ty/exec"

const MAX_CAPACITY = 38

const CEREMONY_TIMELINE = [
  {
    time: "21:40",
    title: "하객 입장 및 자리 착석",
    note: "편안하게 입장해 자리를 잡아 주세요.",
  },
  {
    time: "22:00",
    title: "언약식 개식 및 입장",
    note: "두 사람의 언약식이 시작됩니다.",
  },
  {
    time: "22:15",
    title: "서약 및 반지 교환",
    note: "함께 걸어갈 약속을 나눕니다.",
  },
  {
    time: "22:25",
    title: "기념 촬영 및 자유 교류",
    note: "하객분들과 함께 사진을 남기는 시간입니다.",
  },
]

type TabType = "schedule" | "reservation"
type SideType = "신랑측" | "신부측"

export const ScheduleReservation = () => {
  const [activeTab, setActiveTab] = useState<TabType>("schedule")

  const [nickname, setNickname] = useState("")
  const [side, setSide] = useState<SideType>("신랑측")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const [reservedCount, setReservedCount] = useState<number | null>(null)
  const [loadingCount, setLoadingCount] = useState(false)

  const remainingSeats =
    reservedCount === null ? null : Math.max(0, MAX_CAPACITY - reservedCount)
  const isFull = remainingSeats !== null && remainingSeats <= 0

  const fetchStatus = async (nicknameToCheck?: string) => {
    setLoadingCount(true)
    try {
      const query = nicknameToCheck
        ? `?action=status&nickname=${encodeURIComponent(nicknameToCheck)}`
        : `?action=status`
      const res = await fetch(`${RESERVATION_API_URL}${query}`)
      const data = await res.json()
      if (typeof data?.count === "number") {
        setReservedCount(data.count)
      }
      return data as { ok?: boolean; count?: number; exists?: boolean }
    } catch {
      return null
    } finally {
      setLoadingCount(false)
    }
  }

  useEffect(() => {
    if (activeTab === "reservation") {
      fetchStatus()
    }
  }, [activeTab])

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedNickname = nickname.trim()
    const trimmedPassword = password.trim()

    if (!trimmedNickname) {
      alert("인게임닉네임을 입력해주세요.")
      return
    }
    if (!trimmedPassword) {
      alert("비밀번호를 입력해주세요.")
      return
    }

    setSubmitting(true)
    try {
      const status = await fetchStatus(trimmedNickname)

      if (typeof status?.count === "number" && status.count >= MAX_CAPACITY) {
        alert(`최대 ${MAX_CAPACITY}인 예약이 마감되었습니다.`)
        return
      }

      if (status?.exists) {
        alert("이미 등록된 인게임닉네임입니다.")
        return
      }

      await fetch(RESERVATION_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          nickname: trimmedNickname,
          password: trimmedPassword,
          side,
        }),
      })

      alert("자리 예약이 완료되었습니다!")
      setNickname("")
      setSide("신랑측")
      setPassword("")
      setTimeout(() => {
        fetchStatus()
      }, 800)
    } catch {
      alert("예약 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <LazyDiv className="card schedule-reservation">
      <h2 className="english">
        {activeTab === "schedule" ? "Schedule" : "Reservation"}
      </h2>

      <div className="break" />

      <div
        role="tablist"
        aria-label="식 진행순서 및 자리 예약 탭"
        style={{
          display: "flex",
          gap: "0.5rem",
          padding: "0.25rem",
          borderRadius: "10px",
          background: "rgba(0, 0, 0, 0.05)",
          marginBottom: "0.5rem",
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "schedule"}
          onClick={() => setActiveTab("schedule")}
          style={{
            flex: 1,
            padding: "0.55rem 0.75rem",
            borderRadius: "8px",
            border: "none",
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "schedule" ? "#ffffff" : "transparent",
            color: activeTab === "schedule" ? "#222222" : "#666666",
            boxShadow:
              activeTab === "schedule"
                ? "0 1px 4px rgba(0, 0, 0, 0.08)"
                : "none",
          }}
        >
          식 진행순서
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "reservation"}
          onClick={() => setActiveTab("reservation")}
          style={{
            flex: 1,
            padding: "0.55rem 0.75rem",
            borderRadius: "8px",
            border: "none",
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "reservation" ? "#ffffff" : "transparent",
            color: activeTab === "reservation" ? "#222222" : "#666666",
            boxShadow:
              activeTab === "reservation"
                ? "0 1px 4px rgba(0, 0, 0, 0.08)"
                : "none",
          }}
        >
          자리 예약
        </button>
      </div>

      <div className="break" />

      {activeTab === "schedule" ? (
        <>
          <div className="timeline-list">
            {CEREMONY_TIMELINE.map((step, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-time">{step.time}</div>
                <div>
                  <div className="timeline-title">{step.title}</div>
                  <div className="timeline-note">{step.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="break" />

          <Button onClick={() => setActiveTab("reservation")}>
            자리 예약 탭 열기
          </Button>
        </>
      ) : (
        <form
          onSubmit={handleReserve}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
            textAlign: "left",
          }}
        >
          <div
            style={{
              padding: "0.6rem 0.8rem",
              borderRadius: "8px",
              background: "rgba(0, 0, 0, 0.04)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "0.92rem",
            }}
          >
            <span style={{ fontWeight: 600 }}>남은 인원</span>
            <span>
              {loadingCount && remainingSeats === null
                ? "확인 중..."
                : remainingSeats === null
                  ? `- / ${MAX_CAPACITY}명`
                  : isFull
                    ? `마감 (0 / ${MAX_CAPACITY}명)`
                    : `${remainingSeats}명 남음 (${reservedCount} / ${MAX_CAPACITY}명)`}
            </span>
          </div>

          <div>
            <div style={{ marginBottom: "0.3rem", fontWeight: 600 }}>
              인게임닉네임 *
            </div>
            <input
              type="text"
              value={nickname}
              disabled={submitting || isFull}
              maxLength={20}
              placeholder="인게임닉네임을 입력해주세요"
              onChange={(e) => setNickname(e.target.value)}
              style={{
                width: "100%",
                padding: "0.6rem 0.75rem",
                borderRadius: "8px",
                border: "1px solid #d9d9d9",
                background: "#fff",
                boxSizing: "border-box",
                fontSize: "0.95rem",
              }}
            />
          </div>

          <div>
            <div style={{ marginBottom: "0.3rem", fontWeight: 600 }}>
              신랑측 / 신부측 *
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {(["신랑측", "신부측"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={submitting || isFull}
                  onClick={() => setSide(item)}
                  style={{
                    flex: 1,
                    padding: "0.55rem 0.5rem",
                    borderRadius: "8px",
                    border:
                      side === item ? "1.5px solid #333" : "1px solid #d9d9d9",
                    background: side === item ? "#333" : "#fff",
                    color: side === item ? "#fff" : "#333",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "0.92rem",
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ marginBottom: "0.3rem", fontWeight: 600 }}>
              비밀번호 *
            </div>
            <input
              type="password"
              value={password}
              disabled={submitting || isFull}
              maxLength={20}
              placeholder="비밀번호를 입력해주세요"
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "0.6rem 0.75rem",
                borderRadius: "8px",
                border: "1px solid #d9d9d9",
                background: "#fff",
                boxSizing: "border-box",
                fontSize: "0.95rem",
              }}
            />
          </div>

          <div className="break" />

          <Button type="submit" disabled={submitting || isFull}>
            {isFull
              ? "정원 마감"
              : submitting
                ? "확인 및 등록 중..."
                : "자리 예약하기"}
          </Button>
        </form>
      )}
    </LazyDiv>
  )
}