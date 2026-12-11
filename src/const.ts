import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"
import "dayjs/locale/ko"

// dayjs 설정: UTC 및 타임존 플러그인 확장, 한국어 로캘 설정
dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.locale("ko")

export { dayjs }

/**
 * 예식 일시 설정
 * Asia/Seoul 타임존 기준으로 설정합니다.
 */
export const WEDDING_DATE = dayjs.tz("2026-12-26 22:00", "Asia/Seoul")

/**
 * 예식 일시 포맷
 * 분이 0이면 분을 생략하고, 그 외에는 표시합니다.
 * 예: 2024년 8월 24일 토요일 오후 1시
 */
export const WEDDING_DATE_FORMAT = `2026년 12월 26일 토요일 오후 10시${WEDDING_DATE.minute() === 0 ? "" : " "}`

/**
 * 예식 당월 휴무일 (달력 표시용)
 * 예: 8월 15일 광복절
 */
export const HOLIDAYS = [25]

/**
 * 예식 장소 명칭
 */
export const LOCATION = "이멘마하 웨딩홀"

/**
 * 예식 장소 상세 주소
 */
export const LOCATION_ADDRESS = "인겜닉 창전 혹은 애결 따라오기로 들어와주세요"

/**
 * 카카오톡 공유 시 사용할 위치 정보 주소
 * 필요에 따라 LOCATION과 다르게 설정할 수 있습니다.
 */
export const SHARE_ADDRESS = ""

/**
 * 카카오톡 공유 시 표시될 위치 제목
 */
export const SHARE_ADDRESS_TITLE = LOCATION

/**
 * 지도 서비스(네이버, 카카오)에 사용할 좌표 [경도, 위도]
 */
export const WEDDING_HALL_POSITION = [0,0]

/**
 * 네이버 지도 장소 ID (NMAP_PLACE_ID)
 * 네이버 지도에서 장소 검색 후 URL의 숫자 부분을 입력합니다.
 */
export const NMAP_PLACE_ID = ""

/**
 * 카카오 지도 장소 ID (KMAP_PLACE_ID)
 * 카카오 지도에서 장소 상세보기 클릭 후 URL의 숫자 부분을 입력합니다.
 */
export const KMAP_PLACE_ID = ""

// 신부 정보 설정
export const BRIDE_FULLNAME = "노아"
export const BRIDE_FIRSTNAME = "noa"
export const BRIDE_TITLE = ""
export const BRIDE_FATHER = ""
export const BRIDE_MOTHER = ""

/**
 * 신부측 연락처 및 계좌 정보
 */
export const BRIDE_INFO = [ ]

// 신랑 정보 설정
export const GROOM_FULLNAME = "하칸"
export const GROOM_FIRSTNAME = "hakan"
export const GROOM_TITLE = ""
export const GROOM_FATHER = ""
export const GROOM_MOTHER = ""

/**
 * 신랑측 연락처 및 계좌 정보
 */
export const GROOM_INFO = [ ]

