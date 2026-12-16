/* 우리 동네 투표 모험 | 게임 로직과 데이터
   VS Code에서 Ctrl+F로 아래 항목을 검색하면 해당 부분으로 이동합니다.

   const presets     출발 위치 목록
   function home     첫 화면
   function mapScreen 주변 투표소 지도
   function worldScreen 거리 이동과 투표소 내부
   const ballots     투표용지 7종, 가상 후보, 선출 방식
   function booth    기표소 책상
   function stamp    도장 찍기
   function finishGame 완료 화면
*/

'use strict';

/* ── 01  서울 사전투표소 자료  ·  건물명, 위도, 경도, 주소 ── */
/* 제9회 전국동시지방선거 서울 사전투표소 예시. 실제 선거일의 지정 투표소 안내에는 사용하지 않습니다.
 * 목록 대조: https://kekewo.net/서울-사전투표소
 * 각 주석의 좌표 출처는 건물 또는 단지의 도로명주소를 나타냅니다. 입구 위치와 다를 수 있습니다.
 * 각 행: 건물명, 위도, 경도, 도로명주소
 */
window.stations = [
  ["서초1동주민센터",37.490118,127.019521,"서울특별시 서초구 사임당로 89"], // 서초1동 https://ko.findby.co.kr/details/06637-116503121014-st-652befc34e0223ae18042c22
  ["서초2동주민센터",37.492076,127.024969,"서울특별시 서초구 서초대로70길 51"], // 서초2동 https://ko.findby.co.kr/details/06624-116504163429-st-652befc34e0223ae18042caa
  ["서초3동 자치회관",37.483477,127.012763,"서울특별시 서초구 반포대로8길 11-9"], // 서초3동 https://fpfl.purpleo.co.kr/view/3829
  ["서초4동열린문화센터",37.502716,127.02221,"서울특별시 서초구 서운로26길 3"], // 서초4동 https://ko.findby.co.kr/details/06609-116504163378-st-652befc34e0223ae18042cb2
  ["잠원동주민센터",37.515037,127.01392,"서울특별시 서초구 나루터로 38"], // 잠원동 https://jusoga.com/b/1165010600100580027019687/서울특별시-서초구-나루터로-38-잠원동
  ["반포프라자상가",37.502143,126.986915,"서울특별시 서초구 신반포로3길 8"], // 반포본동 https://findby.co.kr/details/06502-116504163454-st-652bef374e0223ae18031d3a
  ["반포1동주민센터",37.50509,127.013406,"서울특별시 서초구 사평대로 273"], // 반포1동 https://ko.findby.co.kr/details/06544-116502121001-st-652bef374e0223ae18031d5a
  ["반포2동열린문화센터",37.504416,126.998272,"서울특별시 서초구 신반포로 127"], // 반포2동 https://ko.findby.co.kr/details/06505-116503121017-st-65ab0cd300d8c90f98d9ee10
  ["반포3동주민센터",37.512048,127.005609,"서울특별시 서초구 신반포로23길 78"], // 반포3동 https://findby.co.kr/details/06510-116504163452-st-652bf0404e0223ae18052188
  ["반포4동주민센터",37.49748,127.000327,"서울특별시 서초구 사평대로28길 70"], // 반포4동 https://ko.findby.co.kr/details/06577-116504163330-st-652bef374e0223ae18031d90
  ["방배본동주민센터",37.494149,126.988847,"서울특별시 서초구 동광로19길 38"], // 방배본동 https://findby.co.kr/details/06557-116504163118-st-652bef4a4e0223ae180344b9
  ["방배1동주민센터",37.48337,126.994531,"서울특별시 서초구 효령로29길 43"], // 방배1동 https://ko.findby.co.kr/details/06683-116504163630-st-652bef4a4e0223ae18034408
  ["방배2동주민센터",37.479744,126.985511,"서울특별시 서초구 청두곶길 36"], // 방배2동 https://findby.co.kr/details/06690-116504163574-st-652bef4a4e0223ae18034446
  ["방배3동주민센터",37.478435,126.999994,"서울특별시 서초구 방배로 40"], // 방배3동 https://findby.co.kr/details/06705-116503121010-st-652bef4a4e0223ae1803444d
  ["방배열린문화센터",37.489008,126.992242,"서울특별시 서초구 방배로 173"], // 방배4동 https://findby.co.kr/details/06572-116503121010-st-652bef4a4e0223ae18034504
  ["양재1동주민센터",37.471626,127.026721,"서울특별시 서초구 바우뫼로 41"], // 양재1동 https://findby.co.kr/details/06762-116503121009-st-652bf02d4e0223ae1804ffbb
  ["양재2동주민센터",37.470642,127.041314,"서울특별시 서초구 강남대로12길 44"], // 양재2동 https://findby.co.kr/details/06779-116504163008-st-652bf01a4e0223ae1804db2e
  ["내곡열린문화센터",37.449358,127.05831,"서울특별시 서초구 청계산로15길 77"], // 내곡동 https://findby.co.kr/details/06802-116504163753-st-652beff74e0223ae180494d1
  ["신사동주민센터",37.523975,127.022796,"서울특별시 강남구 압구정로 128"], // 신사동 https://findby.co.kr/details/06029-116803122007-st-652b04c08c641f9e38840200
  ["논현1동주민센터",37.51156,127.028361,"서울특별시 강남구 학동로20길 25"], // 논현1동 https://jusoga.com/b/1168010800101330013027971/서울특별시-강남구-학동로20길-25-논현동
  ["논현2동주민센터",37.517295,127.037324,"서울특별시 강남구 학동로43길 17"], // 논현2동 https://jusoga.com/b/1168010800101140024005886/서울특별시-강남구-학동로43길-17-논현동
  ["압구정동주민센터",37.530631,127.030666,"서울특별시 강남구 압구정로33길 48"], // 압구정동 https://findby.co.kr/details/06004-116804166518-st-652b050a8c641f9e388486ad
  ["청담동주민센터",37.52515,127.049302,"서울특별시 강남구 압구정로79길 26"], // 청담동 https://jusoga.com/b/1168010400101240001017709/서울특별시-강남구-압구정로79길-26-청담동
  ["삼성1동주민센터",37.514343,127.062526,"서울특별시 강남구 봉은사로 616"], // 삼성1동 https://ko.findby.co.kr/details/06170-116803122004-st-652b049e8c641f9e3883bed5
  ["삼성2동주민센터",37.511122,127.045911,"서울특별시 강남구 봉은사로 419"], // 삼성2동 https://jusoga.com/b/1168010500100380034016359/서울특별시-강남구-봉은사로-419-삼성동
  ["대치1동주민센터",37.493265,127.056792,"서울특별시 강남구 남부순환로391길 19"], // 대치1동 https://ko.findby.co.kr/details/06280-116804166102-st-652b04478c641f9e3882f906
  ["대치2동주민센터",37.502304,127.064189,"서울특별시 강남구 영동대로65길 24"], // 대치2동 https://findby.co.kr/details/06187-116804166693-st-652b04478c641f9e3882f908
  ["대치4동주민센터",37.499734,127.057865,"서울특별시 강남구 도곡로77길 23"], // 대치4동 https://ko.findby.co.kr/details/06204-116804166244-st-652b04478c641f9e3882f947
  ["역삼1동주민센터",37.495373,127.033286,"서울특별시 강남구 역삼로7길 16"], // 역삼1동 https://findby.co.kr/details/06244-116804166663-st-652b05ba8c641f9e38858fd0
  ["역삼2동주민센터",37.495973,127.046843,"서울특별시 강남구 도곡로43길 25"], // 역삼2동 https://findby.co.kr/details/06219-116804166233-st-652b05b98c641f9e38858f83
  ["도곡1동주민센터",37.48833,127.038885,"서울특별시 강남구 도곡로18길 57"], // 도곡1동 https://ko.findby.co.kr/details/06269-116804166217-st-652b04618c641f9e38833b49
  ["도곡2동주민센터",37.483791,127.046353,"서울특별시 강남구 남부순환로378길 34-9"], // 도곡2동 https://jusoga.com/b/1168011800104590000000001/서울특별시-강남구-남부순환로378길-34-9-도곡동
  ["개포1동주민센터",37.482452,127.060256,"서울특별시 강남구 선릉로 35"], // 개포1동 https://ko.findby.co.kr/details/06321-116803122006-st-67297428e0a7dff87254d7e9
  ["개포2동주민센터",37.489777,127.069064,"서울특별시 강남구 개포로 511"], // 개포2동 https://ko.findby.co.kr/details/06328-116803122001-st-652b03a68c641f9e38812730
  ["강남종합사회복지관",37.493122,127.073815,"서울특별시 강남구 개포로109길 5"], // 개포3동 https://findby.co.kr/details/06335-116804166040-st-652b03a68c641f9e388127c5
  ["개포4동주민센터",37.47714,127.049906,"서울특별시 강남구 개포로24길 33"], // 개포4동 https://ko.findby.co.kr/details/06308-116804166056-st-652b03a68c641f9e38812733
  ["일원본동주민센터",37.483376,127.0865,"서울특별시 강남구 광평로 126"], // 일원본동 https://findby.co.kr/details/06361-116803122002-st-652b05ee8c641f9e3885d33b
  ["대청종합사회복지관",37.492754,127.090982,"서울특별시 강남구 양재대로55길 10"], // 일원1동 https://ko.findby.co.kr/details/06341-116804166557-st-652b05ee8c641f9e3885d358
  ["강남스포츠문화센터",37.489002,127.105281,"서울특별시 강남구 밤고개로1길 52"], // 수서동 https://findby.co.kr/details/06349-116804166315-st-652b04bf8c641f9e388400a6
  ["세곡동주민센터",37.468937,127.107024,"서울특별시 강남구 밤고개로 286"], // 세곡동 https://jusoga.com/b/1168011300102780001027317/서울특별시-강남구-밤고개로-286-율현동
  ["풍납1동주민센터",37.53814,127.122059,"서울특별시 송파구 천호대로152길 7"], // 풍납1동 https://jusoga.com/b/1171010300104760000025679/서울특별시-송파구-천호대로152길-7-풍납동
  ["풍납2동주민센터",37.529281,127.115799,"서울특별시 송파구 토성로 52"], // 풍납2동 https://jusoga.com/b/1171010300104030000024908/서울특별시-송파구-토성로-52-풍납동
  ["거여1동주민센터",37.49702,127.143191,"서울특별시 송파구 오금로53길 32"], // 거여1동 https://jusoga.com/b/1171011300101360016023482/서울특별시-송파구-오금로53길-32-거여동
  ["거여2동주민센터",37.493551,127.146812,"서울특별시 송파구 거마로2길 19"], // 거여2동 https://findby.co.kr/details/05768-117104169045-st-652c07d8f27008be2c48d4e3
  ["마천1동주민센터",37.496007,127.149951,"서울특별시 송파구 마천로 303"], // 마천1동 https://ko.findby.co.kr/details/05757-117103123004-st-652c07e3f27008be2c48f5d0
  ["마천2동주민센터",37.496852,127.148549,"서울특별시 송파구 마천로 287"], // 마천2동 https://findby.co.kr/details/05756-117103123004-st-652c07e3f27008be2c48f5d3
  ["방이1동주민센터",37.510979,127.123919,"서울특별시 송파구 위례성대로16길 22"], // 방이1동 https://ko.findby.co.kr/details/05640-117104169450-st-652c0824f27008be2c49af31
  ["방이2동주민센터",37.516332,127.111334,"서울특별시 송파구 올림픽로34길 5-13"], // 방이2동 https://jusoga.com/b/1171011100100410008000001/서울특별시-송파구-올림픽로34길-5-13-방이동
  ["오륜동주민센터",37.515481,127.134193,"서울특별시 송파구 양재대로 1232"], // 오륜동 https://jusoga.com/b/1171011100100890010015388/서울특별시-송파구-양재대로-1232-방이동
  ["오금동주민센터",37.502993,127.128153,"서울특별시 송파구 중대로25길 5"], // 오금동 https://jusoga.com/b/1171011200100500001014330/서울특별시-송파구-중대로25길-5-오금동
  ["송파1동주민센터",37.506283,127.109351,"서울특별시 송파구 백제고분로 392"], // 송파1동 https://findby.co.kr/details/05666-117103123006-st-652c085cf27008be2c4a52eb
  ["송파2동주민센터",37.502318,127.116737,"서울특별시 송파구 송이로 32"], // 송파2동 https://findby.co.kr/details/05674-117103123011-st-652c085cf27008be2c4a52e9
  ["석촌동주민센터",37.503589,127.103607,"서울특별시 송파구 백제고분로37길 16"], // 석촌동 https://jusoga.com/b/1171010500102650000009994/서울특별시-송파구-백제고분로37길-16-석촌동
  ["삼전동주민센터",37.502751,127.092556,"서울특별시 송파구 백제고분로 236"], // 삼전동 https://findby.co.kr/details/05584-117103123006-st-652c082ef27008be2c49c8af
  ["가락본동주민센터",37.495601,127.121827,"서울특별시 송파구 송파대로28길 39"], // 가락본동 https://ko.findby.co.kr/details/05717-117104169333-st-652c07cef27008be2c48b936
  ["가락1동주민센터",37.49649,127.109865,"서울특별시 송파구 양재대로 925"], // 가락1동 https://ko.findby.co.kr/details/05698-117102000006-st-652c07d8f27008be2c48d4af
  ["가락2동주민센터",37.498706,127.126647,"서울특별시 송파구 중대로20길 6"], // 가락2동 https://findby.co.kr/details/05822-117104169466-st-652c07d8f27008be2c48d4b2
  ["문정1동주민센터",37.490084,127.124196,"서울특별시 송파구 동남로 116"], // 문정1동 https://ko.findby.co.kr/details/05804-117103000034-st-652c0803f27008be2c49538d
  ["문정2동주민센터",37.489895,127.110916,"서울특별시 송파구 중대로 16"], // 문정2동 https://findby.co.kr/details/05834-117103123016-st-652c0803f27008be2c49538e
  ["장지동주민센터",37.488716,127.132533,"서울특별시 송파구 송이로31길 10"], // 장지동 https://ko.findby.co.kr/details/05798-117104169313-st-689a1bd4a8713ac3942b23cd
  ["잠실본동주민센터",37.506076,127.08321,"서울특별시 송파구 백제고분로 145"], // 잠실본동 https://fpt.purpleo.co.kr/view/42880
  ["잠실2동주민센터",37.511954,127.08856,"서울특별시 송파구 올림픽로 159"], // 잠실2동 https://findby.co.kr/details/05502-117103123023-st-652c086ff27008be2c4a8b3d
  ["잠실3동주민센터",37.513285,127.094397,"서울특별시 송파구 잠실로 51-31"], // 잠실3동 https://ko.findby.co.kr/details/05503-117103123015-st-652c0878f27008be2c4aa2b0
  ["잠실4동주민센터",37.520164,127.11225,"서울특별시 송파구 올림픽로35길 16"], // 잠실4동 https://ko.findby.co.kr/details/05507-117104169554-st-652c085df27008be2c4a545d
  ["잠실6동주민센터",37.518117,127.100669,"서울특별시 송파구 올림픽로35길 120"], // 잠실6동 https://findby.co.kr/details/05504-117104169554-st-652c0866f27008be2c4a6bfe
  ["잠실7동주민센터",37.508678,127.077115,"서울특별시 송파구 올림픽로4길 17"], // 잠실7동 https://findby.co.kr/details/05572-117104169439-st-652c086ff27008be2c4a8a79
  ["위례동주민센터",37.481166,127.143938,"서울특별시 송파구 위례광장로 210"], // 위례동 https://ko.findby.co.kr/details/05849-117103000238-st-652c0882f27008be2c4ac04c
];

/* ── 02  광역시 사전투표소 자료 ── */
// 제9회 전국동시지방선거 사전투표소 발췌. 좌표는 해당 시설의 대표 위치이며 출입구와 차이가 있습니다.
// https://kekewo.net/부산-사전투표소
// https://kekewo.net/대구-사전투표소
// https://kekewo.net/인천-사전투표소
// https://kekewo.net/대전-사전투표소
window.stations.push(...[
  // https://www.jiwon24.kr/busan-haeundae-gu-u-2i-dong/
  ["우2동행정복지센터",35.171208,129.139934,"부산광역시 해운대구 해운대로383번가길 7"],
  // https://www.jiwon24.kr/busan-haeundae-gu-u-3sam-dong/
  ["우3동행정복지센터",35.159733,129.143307,"부산광역시 해운대구 해운대해변로 104"],
  // https://fpt.purpleo.co.kr/view/33708
  ["해운대구청",35.162946,129.163766,"부산광역시 해운대구 중동2로 11"],
  // https://www.jiwon24.kr/busan-haeundae-gu-jung-2i-dong/
  ["중2동행정복지센터",35.162005,129.179291,"부산광역시 해운대구 좌동순환로433번길 34"],
  // https://fpt.purpleo.co.kr/view/33487
  ["좌3동행정복지센터",35.172277,129.16661,"부산광역시 해운대구 좌동순환로 65"],
  // https://www.jiwon24.kr/daegu-jung-gu-samdeok-dong/
  ["삼덕동행정복지센터",35.865525,128.60894,"대구광역시 중구 달구벌대로447길 72-11"],
  // https://www.jiwon24.kr/daegu-jung-gu-seongnae-3sam-dong/
  ["성내3동행정복지센터",35.874943,128.581805,"대구광역시 중구 달성로 111"],
  // https://www.jiwon24.kr/daegu-jung-gu-daesin-dong/
  ["대신동행정복지센터",35.865551,128.576338,"대구광역시 중구 달구벌대로389길 50"],
  // https://www.jiwon24.kr/daegu-jung-gu-daebong-1il-dong/
  ["대봉1동행정복지센터",35.861545,128.604392,"대구광역시 중구 달구벌대로440길 27"],
  // https://www.jiwon24.kr/daegu-jung-gu-daebong-2i-dong/
  ["대봉2동행정복지센터",35.858759,128.599366,"대구광역시 중구 대봉로47길 31"],
  // https://www.jiwon24.kr/incheon-yeonsu-gu-ongnyeon-1il-dong/
  ["옥련1동행정복지센터",37.427375,126.655091,"인천광역시 연수구 비류대로186번길 14"],
  // https://www.jiwon24.kr/incheon-yeonsu-gu-yeonsu-1il-dong/
  ["연수1동행정복지센터",37.422254,126.681056,"인천광역시 연수구 함박뫼로 127"],
  // https://www.jiwon24.kr/incheon-yeonsu-gu-yeonsu-2i-dong/
  ["연수2동행정복지센터",37.411667,126.681835,"인천광역시 연수구 원인재로 158"],
  // https://www.jiwon24.kr/incheon-yeonsu-gu-yeonsu-3sam-dong/
  ["연수3동행정복지센터",37.41933,126.691961,"인천광역시 연수구 원인재로 283"],
  // https://www.jiwon24.kr/incheon-yeonsu-gu-dongchun-1il-dong/
  ["동춘1동행정복지센터",37.409601,126.670775,"인천광역시 연수구 먼우금로 117"],
  // https://www.jiwon24.kr/incheon-yeonsu-gu-dongchun-2i-dong/
  ["동춘2동행정복지센터",37.402751,126.669322,"인천광역시 연수구 먼우금로 41"],
  // https://fpt.purpleo.co.kr/view/9718
  ["대전광역시청",36.35029,127.384984,"대전광역시 서구 둔산로 100"],
  // https://megojigo.com/bbs/board.php?bo_table=evcharging&wr_id=35954
  ["대전 서구청",36.355128,127.384075,"대전광역시 서구 둔산서로 100"],
  // https://ko.findby.co.kr/details/35223-301703166039-st-652b18c58c641f9e3891884e
  ["대전월평중학교",36.356596,127.367216,"대전광역시 서구 월평동로 21"],
  // https://fsch.purpleo.co.kr/view/2154
  ["대전괴정중학교",36.340403,127.378843,"대전광역시 서구 가장로 15"]
]);
// https://kekewo.net/광주-사전투표소
// https://kekewo.net/울산-사전투표소
window.stations.push(...[
  // https://fsch.purpleo.co.kr/view/1340
  ["광주양동초등학교",35.154429,126.898911,"광주광역시 서구 경열로121번길 5"],
  // https://pfh.purpleo.co.kr/view/2270
  ["광주학생교육문화회관",35.155802,126.857147,"광주광역시 서구 상무민주로 61"],
  // https://imgobot.com/학교/광주/서구/광주화정초등학교병설유치원-91122056832265673835
  ["광주화정초등학교",35.14865,126.871805,"광주광역시 서구 월드컵4강로146번길 10"],
  // https://www.jiwon24.kr/ulsan-nam-gu-sinjeong-1il-dong/
  ["신정1동행정복지센터",35.541336,129.306546,"울산광역시 남구 월평로9번길 7"],
  // https://www.jiwon24.kr/ulsan-nam-gu-sinjeong-3sam-dong/
  ["신정3동행정복지센터",35.545061,129.316387,"울산광역시 남구 월평로103번길 18"],
  // https://www.jiwon24.kr/ulsan-nam-gu-sinjeong-4sa-dong/
  ["신정4동행정복지센터",35.529353,129.314428,"울산광역시 남구 수암로64번길 16"]
]);

/* ── 03  그 밖의 지역 사전투표소 자료 ── */
/* 제9회 전국동시지방선거 사전투표소 예시. 각 도시의 일부 시설을 수록했습니다.
 * 좌표는 도로명주소나 해당 시설 단지 기준으로 입구와 다를 수 있습니다.
 * 경남연구원은 단지 주차장 충전소 위치를 사용합니다.
 * 실시간 투표소 안내에는 사용하지 않습니다.
 */
window.stations.push(...[
  // 수원시 팔달구  https://kekewo.net/경기도-사전투표소-2
  ["행궁동행정복지센터",37.284004,127.012631,"경기도 수원시 팔달구 신풍로23번길 40"], // 행궁동 https://fpt.purpleo.co.kr/view/48153
  ["지동행정복지센터",37.281516,127.024659,"경기도 수원시 팔달구 세지로 339"], // 지동 https://fpt.purpleo.co.kr/view/44958
  ["인계동행정복지센터",37.269646,127.025638,"경기도 수원시 팔달구 장다리로 221"], // 인계동 https://findby.co.kr/details/16474-411153175043-st-69dd1421024c878cb773e7c8
  ["고등동행정복지센터",37.273466,127.001127,"경기도 수원시 팔달구 고등로 37"], // 고등동 https://findby.co.kr/details/16452-411153176001-st-652c084df27008be2c4a2d22
  ["화서1동행정복지센터",37.276419,126.995039,"경기도 수원시 팔달구 동말로4번길 10"], // 화서1동 https://findby.co.kr/details/16442-411154328135-st-652c08bef27008be2c4b74fa
  // 성남시 분당구  https://kekewo.net/경기도-사전투표소-2
  ["수내1동행정복지센터",37.375581,127.117874,"경기도 성남시 분당구 내정로173번길 21"], // 수내1동 https://ko.findby.co.kr/details/13597-411354340036-st-652beef04e0223ae18029284
  ["수내2동행정복지센터",37.372414,127.120793,"경기도 성남시 분당구 내정로166번길 17"], // 수내2동 https://findby.co.kr/details/13599-411354340035-st-652beef04e0223ae18029286
  ["서현1동행정복지센터",37.383003,127.126036,"경기도 성남시 분당구 중앙공원로39번길 35"], // 서현1동 https://jusoga.com/b/4113510500100890001000001/경기도-성남시-분당구-중앙공원로39번길-35-서현동
  ["서현2동행정복지센터",37.376053,127.134607,"경기도 성남시 분당구 돌마로476번길 17"], // 서현2동 https://findby.co.kr/details/13586-411354340061-st-652beedd4e0223ae18026e43
  ["이매1동행정복지센터",37.399556,127.127163,"경기도 성남시 분당구 성남대로779번길 10"], // 이매1동 https://findby.co.kr/details/13566-411354340272-st-652bef154e0223ae1802e355
  // 춘천시  https://kekewo.net/강원특별자치도-사전투표소
  ["소양동행정복지센터",37.88231,127.724773,"강원특별자치도 춘천시 금강로 17"], // 소양동 https://findby.co.kr/details/24272-511103218004-st-652bebf24e0223ae18fc86c7
  ["교동초등학교",37.88109,127.737313,"강원특별자치도 춘천시 교동길 29"], // 교동 https://findby.co.kr/details/24262-511104454066-st-652bc4368c641f9e38b26347
  ["조운동행정복지센터",37.879417,127.730347,"강원특별자치도 춘천시 아침길 11"], // 조운동 https://findby.co.kr/details/24352-511104454465-st-652bec994e0223ae18fde6b4
  ["약사명동행정복지센터",37.876525,127.724691,"강원특별자치도 춘천시 망대길 9"], // 약사명동 https://findby.co.kr/details/24357-511104454203-st-652bec9b4e0223ae18fde821
  ["효자1동행정복지센터",37.87218,127.72755,"강원특별자치도 춘천시 효자상길 9"], // 효자1동 https://findby.co.kr/details/24336-511104454798-st-652bed2b4e0223ae18fef97f
  // 청주시 상당구  https://kekewo.net/충청북도-사전투표소-2
  ["주성초등학교",36.641424,127.4852,"충청북도 청주시 상당구 교서로 45"], // 중앙동 https://findby.co.kr/details/28546-431113236004-st-652ba5968c641f9e38aee34f
  ["성안동행정복지센터",36.631682,127.493239,"충청북도 청주시 상당구 대성로 72"], // 성안동 https://ko.findby.co.kr/details/28716-431113236014-st-652ba3038c641f9e38ae8c31
  ["탑대성동행정복지센터",36.633149,127.4967,"충청북도 청주시 상당구 당산로 9"], // 탑·대성동 https://ko.findby.co.kr/details/28518-431113236013-st-652b99218c641f9e38ad366f
  ["금천동행정복지센터",36.624449,127.499263,"충청북도 청주시 상당구 쇠내로 50"], // 금천동 https://findby.co.kr/details/28734-431113236032-st-661c8b088f6bef86a4cf2f24
  ["용담초등학교",36.636337,127.501385,"충청북도 청주시 상당구 용담로105번길 32"], // 용담·명암·산성동 https://ko.findby.co.kr/details/28519-431114508493-st-652ba8228c641f9e38af386c
  // 천안시 동남구  https://kekewo.net/충청남도-사전투표소-2
  ["문성동행정복지센터",36.810992,127.150272,"충청남도 천안시 동남구 문화로 15"], // 문성동 https://findby.co.kr/details/31128-441313249012-st-652c082ff27008be2c49ccec
  ["원성1동행정복지센터",36.807192,127.158354,"충청남도 천안시 동남구 충절로 130"], // 원성1동 https://findby.co.kr/details/31127-441313249055-st-652c08d0f27008be2c4b9f98
  ["원성2동행정복지센터",36.801426,127.160836,"충청남도 천안시 동남구 고재15길 15"], // 원성2동 https://findby.co.kr/details/31187-441314547034-st-652c08ebf27008be2c4bf055
  ["봉명동행정복지센터",36.805783,127.139413,"충청남도 천안시 동남구 봉정로 39"], // 봉명동 https://ko.findby.co.kr/details/31151-441313250053-st-652c0854f27008be2c4a3a41
  ["신안동행정복지센터",36.817375,127.160279,"충청남도 천안시 동남구 신부3길 16-6"], // 신안동 https://findby.co.kr/details/31125-441314547441-st-652c08b1f27008be2c4b4b45
  // 전주시 완산구  https://kekewo.net/제9회-전국동시지방선거-사전투표소-현황-전북특
  ["중앙동주민센터",35.823533,127.140621,"전북특별자치도 전주시 완산구 태평3길 43-17"], // 중앙동 https://findby.co.kr/details/54997-521114598369-st-652c0849f27008be2c4a1630
  ["한국전통문화전당",35.82058,127.148245,"전북특별자치도 전주시 완산구 현무1길 20"], // 풍남동 https://findby.co.kr/details/55000-521114598413-st-652c0767f27008be2c4798fd
  ["노송동주민센터",35.824419,127.158374,"전북특별자치도 전주시 완산구 인봉1길 54"], // 노송동 https://findby.co.kr/details/55011-521114598296-st-652c0823f27008be2c49aa13
  ["완산동주민센터",35.809222,127.134853,"전북특별자치도 전주시 완산구 강당2길 7"], // 완산동 https://ko.findby.co.kr/details/55047-521114598009-st-652c0802f27008be2c494e37
  ["동서학동주민센터",35.809501,127.152246,"전북특별자치도 전주시 완산구 서학로 26"], // 동서학동 https://ko.findby.co.kr/details/55100-521113266036-st-652c0794f27008be2c4815fd
  // 창원시 성산구  https://practical.gody.co.kr/경상남도-창원시성산구-사전투표소-어디-2026-지방선거/
  ["반송동행정복지센터",35.235943,128.669512,"경상남도 창원시 성산구 원이대로473번길 19-14"], // 반송동 https://findby.co.kr/details/51427-481234784210-st-652c0b81f27008be2c5372c2
  ["중앙동행정복지센터",35.221051,128.67371,"경상남도 창원시 성산구 외동반림로 5"], // 중앙동 https://opendatflow.com/public-facility-openings/3038
  ["경남연구원",35.235525,128.68738,"경상남도 창원시 성산구 용지로 248"], // 용지동 https://82rg.com/nearby/ev/KP004788
  ["동산초등학교",35.214101,128.6901,"경상남도 창원시 성산구 단정로 126"], // 상남동 https://findby.co.kr/details/51501-481233328006-st-652c0ba1f27008be2c53cf83
  ["사파동주민자치센터",35.215843,128.708712,"경상남도 창원시 성산구 대암로 109"], // 사파동 https://ko.findby.co.kr/details/51461-481233328007-st-652c0b80f27008be2c5370b7
  // 포항시 북구  https://kt99.tistory.com/4126?category=1089596
  ["포항시북구청",36.043742,129.368577,"경상북도 포항시 북구 삼호로 36"], // 중앙동 https://findby.co.kr/details/37722-471133304014-st-652c0ffbf27008be2c610c7b
  ["포항국민체육센터",36.035484,129.341527,"경상북도 포항시 북구 양학로 166"], // 양학동 https://findby.co.kr/details/37690-471133304026-st-652c1036f27008be2c61c8e2
  ["죽도동행정복지센터",36.031211,129.363202,"경상북도 포항시 북구 죽도로40번길 28"], // 죽도동 https://findby.co.kr/details/37744-471134712404-st-652c1024f27008be2c618fa4
  ["포항시여성문화관",36.056393,129.362247,"경상북도 포항시 북구 새천년대로933번길 20"], // 우창동 https://findby.co.kr/details/37636-471134712371-st-652c1013f27008be2c6158ae
  ["포항동부초등학교",36.063117,129.380476,"경상북도 포항시 북구 삼호로 273"], // 두호동 https://findby.co.kr/details/37620-471133304014-st-652c0ffdf27008be2c611497
  // 목포시  https://www.welfarehello.com/community/hometownNews/목포시-사전투표소-안내-5월-29일30일--25de9a8c-f9ee-463c-97f4-6168106866a6
  ["산정동행정복지센터",34.809093,126.38665,"전라남도 목포시 양을로 144"], // 산정동 https://findby.co.kr/details/58648-121103281052-st-6a4c291667acb17848d17b4d
  ["죽교동행정복지센터",34.799824,126.375092,"전라남도 목포시 북항로81번길 6"], // 죽교동 https://findby.co.kr/details/58719-121104643254-st-6a4c295767acb17848d35f37
  ["대성동행정복지센터",34.799237,126.383689,"전라남도 목포시 마파지로 20"], // 대성동 https://findby.co.kr/details/58712-121103281018-st-6a4c290f67acb17848d14be0
  ["목원동행정복지센터",34.79306,126.382723,"전라남도 목포시 수문로 32"], // 목원동 https://findby.co.kr/details/58724-121103281047-st-6a4c290c67acb17848d1391a
  ["용해동행정복지센터",34.81655,126.399362,"전라남도 목포시 용당로 335"], // 용해동 https://findby.co.kr/details/58613-121103281058-st-6a4c294c67acb17848d30e46
]);

/* ── 04  시작 화면의 픽셀 마을, 제목, 캐릭터 ── */
// Original pixel art. All scenery is drawn locally on a small pixel grid.

function paintTown(canvas) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    portrait = w / h < 1.05;
  const s = portrait ? Math.min(h / 398, Math.max(w / 328, h / 492)) : Math.min(w / 466, h / 276);
  const W = canvas.width = Math.round(w / s),
    H = canvas.height = Math.round(h / s);
  const p = canvas.getContext('2d');
  let seed = 71;
  const rand = n => Math.floor((seed = seed * 16807 % 2147483647) / 2147483647 * n);
  function r(x, y, a, b, c) {
    p.fillStyle = c;
    p.fillRect(Math.floor(x), Math.floor(y), Math.ceil(a), Math.ceil(b));
  }
  function poly(pts, c) {
    p.fillStyle = c;
    p.beginPath();
    pts.forEach(([x, y]) => p.lineTo(x, y));
    p.closePath();
    p.fill();
  }
  function line(x, y, X, Y, c, size = 1) {
    let n = Math.max(Math.abs(X - x), Math.abs(Y - y));
    for (let i = 0; i <= n; i++) r(x + (X - x) * i / n, y + (Y - y) * i / n, size, size, c);
  }
  const ink = '#0c2147',
    glass = '#36588d',
    milk = '#ffffff';
  const base = H - (portrait ? 49 : Math.round(H * .205)),
    cx = Math.round(W * (portrait ? .55 : .736));
  let g = p.createLinearGradient(0, 0, 0, base);
  ['#ffffff', '#e6f0ff', '#f7fbff', '#ffffff'].forEach((c, i) => g.addColorStop([0, .43, .85, 1][i], c));
  r(0, 0, W, H, g);
  function cloud(x, y, z) {
    p.save();
    p.translate(x, y);
    p.scale(z, z);
    for (let [off, c] of [[3, '#cadcf3'], [0, '#ffffff']]) {
      for (let [a, b, u, v] of [[-9, 0, 83, 3], [0, -4, 62, 6], [6, -8, 47, 7], [16, -13, 19, 7], [21, -17, 11, 6], [38, -11, 9, 4], [67, -2, 8, 3], [77, 1, 9, 2], [-16, 2, 5, 1]]) r(a, b + off, u, v, c);
    }
    p.restore();
  }
  for (let x = -25; x < W; x += 92 + rand(92)) cloud(x, base - 65 - rand(48), 1 + rand(3) * .5);
  cloud(W * .4, Math.round(H * .17), .8);
  cloud(W * .83, Math.round(H * .23), 1.3);
  cloud(-31, H * .22, .9);
  if (portrait) {
    cloud(W * .7, H * .13, .7);
    cloud(-24, H * .63, .94);
    cloud(W * .8, H * .54, .7);
  }
  for (let i = 0; i < 11; i++) {
    let x = rand(W),
      y = rand(base - 95);
    r(x, y, 1, 5, '#ffffffbb');
    r(x - 2, y + 2, 5, 1, '#ffffffbb');
  }
  for (let j = 0; j < 3; j++) {
    for (let x = 0; x < W; x += 3) {
      let y = base - 56 + j * 15 + Math.floor(8 * Math.sin(x * .047 + j * 2) + 5 * Math.sin(x * .103) + rand(3));
      r(x, y, 3, H - y, ['#e3edf9', '#bbcfe8', '#8caad4'][j]);
    }
  }
  for (let x = -11; x < W; x += 20 + rand(16)) {
    let y = base - 30 - rand(52),
      b = 18 + rand(12);
    r(x + 2, y - 3, b - 7, 4, '#96b2d2');
    r(x + 5, y - 5, 4, 4, '#ecf3ff');
    r(x, y, b, base - y, '#f8fbff');
    r(x + b - 7, y, 7, base - y, '#c2d6ed');
    for (let k = y + 4; k < base; k += 6) {
      for (let l = x + 2; l < x + b - 8; l += 5) r(l, k, 3, 3, rand(3) ? '#9eb8d8' : '#c6d9ef');
      r(x + b - 5, k, 3, 3, '#718fb6');
    }
  }
  p.save();
  p.translate(cx, base);
  r(-W, -12, W * 2, H, '#b6cce8');
  r(-W, -5, W * 2, H, '#f8fbff');
  for (let i = 0; i < W * 2; i++) {
    let x = rand(2 * W) - W,
      y = rand(76);
    r(x, y, rand(9) + 1, rand(3) + 1, ['#cadbef', '#e3efff', '#ffffff', '#8faccf'][rand(4)]);
  }
  function bush(x, y, k = 1, t = 0) {
    p.save();
    p.translate(x, y);
    p.scale(k, k);
    let colors = t ? ['#243f69', '#4d6d9b', '#7a9cc8', '#b4ceec', '#f6fbff'] : ['#264877', '#6384ad', '#97b4d6', '#d5e6fa', '#ffffff'];
    for (let j = 0; j < 4; j++) {
      for (let [a, b, u, v] of [[-12, -4, 24, 7], [-9, -8, 19, 10], [-5, -11, 11, 10], [-13, -1, 5, 3], [9, -6, 3, 7]]) {
        r(a + j - 2, b - j * 1.6, u - j, v - j * .6, colors[j]);
      }
      for (let i = 0; i < 14; i++) r(rand(20) - 10, rand(9) - 10 - j * 2, rand(4) + 1, 2, colors[j]);
    }
    for (let i = 0; i < 12; i++) r(rand(17) - 9, rand(6) - 18, rand(4) + 1, 2, colors[4]);
    p.restore();
  }
  function tree(x, y, s) {
    p.save();
    p.translate(x, y);
    p.scale(s, s);
    r(-5, -34, 10, 34, '#0c203a');
    r(-2, -26, 5, 25, '#314767');
    r(1, -25, 2, 24, '#607ca2');
    line(1, -8, 13, -28, '#1f3656', 3);
    line(-2, -10, -16, -22, '#192d4b', 3);
    bush(-9, -23, 1.4, 1);
    bush(11, -25, 1.35, 1);
    bush(-6, -32, 1.5, 1);
    bush(9, -39, 1.2);
    bush(-3, -46, 1.1);
    p.restore();
  }
  for (let x = -W; x < W; x += 14) bush(x, -9, 1.2 + rand(6) / 10, 1);
  // tiled forecourt
  for (let y = -7; y < H - base; y++) {
    let L = -28 - (y + 7) * 1.48,
      R = 29 + (y + 7) * .89;
    r(L - 3, y, R - L + 6, 1, '#4b668d');
    r(L, y, R - L, 1, '#ffffff');
    r(L + 3, y, R - L - 6, 1, '#ffffff');
    if ([0, 7, 16, 28, 43, 62, 86, 114, 148, 188].includes(y)) r(L + 3, y, R - L - 6, 1, '#c1d4ea');
    for (let i = -2; i <= 2; i++) r((i + .23) * (11 + y * .39) - y * .26, y, 1, 1, '#d6e4f3');
  }
  for (let i = 0; i < 95; i++) {
    let y = rand(90),
      x = rand(45 + y * 2) - 25 - y * 1.3;
    r(x, y, 1 + rand(7), 1, rand(2) ? '#ffffff' : '#e7f0fb');
  }
  // School building
  tree(-95, -8, 1.4);
  tree(86, -7, 1.65);
  r(-84, -90, 161, 87, '#162a49');
  r(-82, -87, 156, 82, '#93adc9');
  r(-79, -87, 148, 82, '#ffffff');
  for (let k = -82; k < -4; k += 4) for (let x = -79; x < 66; x += 8) r(x + (k % 8 ? 3 : 0), k, 6, 2, rand(5) ? '#f6f9ff' : '#e5ecf7');
  for (let y of [-83, -57, -31]) {
    r(-82, y - 4, 155, 4, '#8aa7c5');
    for (let x of [-76, -56, -36, 24, 44, 64]) {
      let b = x == 64 ? 8 : 16;
      r(x - 1, y - 1, b + 2, 20, '#6586b2');
      r(x, y, b, 18, '#ffffff');
      r(x + 1, y + 1, b - 2, 16, '#152b4b');
      r(x + 2, y + 3, b - 4, 13, glass);
      r(x + 2, y + 3, b - 4, 7, '#92b9e5');
      for (let i = 0; i < b - 5; i++) r(x + 2 + i, y + 3 + (b - i) * .46, 2, 3, '#d2e4ff');
      r(x + b / 2 - 1, y, 2, 18, '#ffffff');
      r(x, y + 6, b, 1, '#ffffff');
      r(x - 2, y + 18, b + 4, 2, '#ffffff');
    }
  }
  function roof(x, y, w) {
    r(x, y, w, 9, ink);
    r(x + 1, y + 1, w - 2, 5, '#223e68');
    r(x + 1, y + 1, w - 2, 2, '#54769f');
    r(x + 1, y + 7, w - 2, 1, '#bdcee9');
  }
  roof(-88, -95, 169);
  r(-29, -102, 57, 99, '#38537c');
  r(-27, -104, 52, 101, '#ffffff');
  r(-24, -99, 46, 96, '#aac1db');
  r(-21, -97, 40, 90, '#ffffff');
  roof(-33, -108, 64);
  for (let x of [-17, -5, 7]) {
    r(x, -94, 10, 28, '#ffffff');
    r(x + 1, -93, 8, 26, '#173159');
    r(x + 2, -92, 6, 23, '#456c9e');
    r(x + 2, -90, 6, 12, '#a4c6ea');
    r(x, -84, 10, 2, milk);
  }
  r(-26, -49, 52, 44, '#597598');
  r(-19, -43, 38, 37, '#193861');
  r(-17, -38, 34, 31, '#0a1936');
  for (let x of [-18, 10]) {
    r(x, -39, 8, 32, '#ffffff');
    r(x + 1, -37, 6, 28, '#3b608e');
    r(x + 1, -34, 6, 12, '#92b7de');
    r(x + 1, -24, 6, 1, milk);
  }
  for (let x of [-29, 21]) {
    r(x, -50, 9, 46, '#748eaf');
    r(x + 1, -46, 6, 42, '#ffffff');
    r(x - 1, -11, 10, 6, '#b2c7e2');
  }
  roof(-36, -51, 71);
  r(-34, -68, 68, 20, ink);
  r(-32, -66, 64, 16, milk);
  // vote seal
  function seal(x, y) {
    let c = '#e44a52';
    r(x - 4, y - 5, 9, 1, c);
    r(x - 4, y + 5, 9, 1, c);
    r(x - 5, y - 4, 1, 9, c);
    r(x + 5, y - 4, 1, 9, c);
    r(x - 4, y, 9, 1, c);
    line(x, y, x + 3, y - 4, c);
    line(x, y, x + 3, y + 4, c);
  }
  seal(-23, -58);
  p.restore();
  p.save();
  p.translate(cx, base);
  // hand lettered 투표소
  const strokes = [[0, 0, 11, 2], [0, 2, 2, 4], [0, 3, 11, 1], [0, 5, 11, 2], [0, 8, 11, 2], [5, 9, 2, 4], [15, 0, 11, 2], [16, 2, 2, 5], [23, 2, 2, 5], [15, 6, 11, 2], [18, 8, 2, 3], [21, 8, 2, 3], [15, 11, 11, 2], [35, 0, 2, 4], [33, 3, 6, 2], [31, 5, 4, 2], [37, 5, 4, 2], [30, 6, 3, 2], [39, 6, 3, 2], [35, 8, 2, 4], [30, 11, 12, 2]];
  for (let [x, y, w, h] of strokes) r(x - 13, y - 65, w, h, ink);
  for (let j = 0; j < 3; j++) {
    r(-23 - 3 * j, -8 + 3 * j, 46 + 6 * j, 4, '#849bb8');
    r(-23 - 3 * j, -8 + 3 * j, 46 + 6 * j, 2, '#ffffff');
  }
  // gate
  for (let d of [-1, 1]) {
    p.save();
    p.scale(d, 1);
    for (let x = 40; x < 104; x += 5) {
      r(x, -28, 2, 28, '#354e6a');
      r(x, -28, 1, 25, '#92adba');
    }
    for (let y of [-25, -13]) r(40, y, 63, 2, '#344d63');
    r(38, -9, 65, 11, '#46618b');
    r(34, -35, 14, 38, '#1d365d');
    r(35, -34, 10, 35, '#6987ac');
    for (let y = -31; y < 1; y += 4) r(35, y, 10, 1, '#a1b9d6');
    r(32, -37, 17, 5, ink);
    r(33, -36, 15, 3, milk);
    for (let x = 53; x < 112; x += 16) bush(x, 2, .86 + rand(4) * .1);
    p.restore();
  }
  tree(97, 5, 1.63);
  tree(-114, 6, 1.17);
  tree(-cx + 10, 13, 1.68);
  // wayfinding sign and flowers
  r(42, -7, 4, 27, '#243f62');
  r(42, -6, 2, 25, '#5977a2');
  r(28, -11, 31, 19, ink);
  r(29, -10, 29, 16, '#ffffff');
  r(35, -3, 18, 3, '#132f57');
  for (let i = 0; i < 6; i++) r(33 + i, -3 - i, 4, 3 + 2 * i, '#132f57');
  for (let i = 0; i < 180; i++) {
    let x = rand(W) - cx,
      y = rand(H - base);
    if (x > -38 - y * 1.52 && x < 38 + .96 * y) continue;
    if (x > 25 && x < 63 && y < 22) continue;
    r(x, y, 1, 3, '#35598b');
    r(x - 1, y + 1, 3, 1, '#5074a1');
    if (rand(3) == 0 && !(x > 24 && x < 63 && y < 22)) {
      r(x - 1, y - 2, 4, 2, rand(2) ? milk : '#7394c1');
      r(x, y - 3, 2, 4, '#ffffff');
      r(x, y - 2, 2, 2, '#d8ebff');
    }
  }
  for (let x = -cx - 10; x < W - cx + 30; x += 25) {
    if (x > -118 && x < 110) continue;
    bush(x, H - base + rand(11), 1.35 + rand(10) * .1, 1);
  }
  p.restore();
  return {
    x: cx / W * 100,
    y: base / H * 100,
    s: w / W,
    portrait
  };
}
// Square lettering drawn on a 16-unit grid.

function gameTitle() {
  const circle = (x, y, w, h) => [[x + 2, y, w - 4, 3], [x, y + 2, 3, h - 4], [x + 2, y + h - 3, w - 4, 3], [x + w - 3, y + 2, 3, h - 4], [x + 1, y + 1, 2, 2], [x + w - 3, y + 1, 2, 2], [x + 1, y + h - 3, 2, 2], [x + w - 3, y + h - 3, 2, 2]];
  const glyphs = [[...circle(1, 0, 14, 9), [0, 10, 16, 3], [6, 12, 4, 4]], [[0, 0, 10, 3], [7, 2, 3, 6], [0, 5, 9, 3], [0, 6, 3, 8], [0, 12, 11, 3], [12, 0, 4, 16]], [[1, 0, 14, 2.5], [1, 1, 3, 5], [1, 4, 14, 2], [6, 5, 4, 3], [0, 7, 16, 2], [4, 10, 8, 1.6], [4, 14.4, 8, 1.6], [2, 11, 3, 4], [11, 11, 3, 4]], [[0, 1, 3, 13], [0, 11, 7, 3], [8, 0, 3, 16], [6, 6, 4, 3], [12.5, 0, 3.5, 16]], [[1, 0, 14, 2.5], [1, 0, 3, 9], [2, 3.5, 13, 2], [1, 6.5, 14, 2.5], [0, 10, 16, 3], [6, 12, 4, 4]], [[1, 0, 14, 3], [2, 2, 3, 6], [11, 2, 3, 6], [1, 7, 14, 3], [4, 9, 3, 5], [9, 9, 3, 5], [0, 13, 16, 3]], [[1, 0, 14, 3], [1, 2, 3.5, 6], [11.5, 2, 3.5, 6], [1, 7, 14, 3], [6, 9, 4, 5], [0, 13, 16, 3]], [[3, 0, 5, 2], [0, 2, 11, 2], [2, 4.5, 7, 1.4], [2, 8.3, 7, 1.4], [.5, 5, 2.8, 4], [7.7, 5, 2.8, 4], [12.5, 0, 3.5, 10], [10, 5, 4, 2.5], [1, 10.5, 15, 1.5], [1, 12, 3, 4], [13, 12, 3, 4], [1, 14.5, 15, 1.5]]];
  const art = glyphs.map((G, i) => '<g transform="translate(' + [0, 18, 40, 58][i % 4] + ' ' + (i < 4 ? 0 : 21) + ')">' + G.map(([x, y, w, h]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>').join('') + '</g>');
  const layer = (y, color, border) => '<g transform="translate(0 ' + y + ')" stroke="' + (border ? '#0a1d40' : 'none') + '" stroke-width="2.1" fill="' + color + '">' + art.join('') + '</g>';
  return '<svg viewBox="-2 -2 78 43" shape-rendering="crispEdges" aria-label="우리 동네 투표 모험" role="img">' + layer(2, '#0a1d40', 1) + layer(0, '#0a1d40', 1) + layer(.6, '#9fb6d6') + '<g fill="#ffffff">' + art.slice(0, 4).join('') + '</g><g fill="#a3bbdc" transform="translate(0 .6)">' + art.slice(4).join('') + '</g><g fill="#ffffff">' + art.slice(4).join('') + '</g></svg>';
}

function sprite(rows, colors) {
  const svg = rows.map((row, y) => [...row].map((ch, x) => colors[ch] ? '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + colors[ch] + '"/>' : '').join('')).join('');
  return '<svg aria-hidden="true" viewBox="0 0 ' + Math.max(...rows.map(s => s.length)) + ' ' + rows.length + '" shape-rendering="crispEdges">' + svg + '</svg>';
}
const walker = sprite(['      kkkkkkk', '    kkbbbbbbbkk', '   kbaaabbbbbbbk', '  kbbaabbbbbbbbdk', '  kbbbbbbbddbbbdk', ' kbbbbdbbbbbdddddk', ' kbbbbbddddddddddk', ' kdddddddddddddddk', ' kdddddkkddddkddsk', ' kdddddkskddksssssk', '  kddddksskkssskssk', '  kdddddksssssskssk', '   kdddddkswwwsssk', '    kkkkkowsssssk', '   kyyyyykoowkkk', '  kyhhhhhykoook', '  kyYYYYYykkoook', '  kyyyyyyykwooook', '  kykkkkkykwooook', '  kyYYYYYykwwsssk', '  kyYhhYYykwwsssk', '   kyyyyykkkkskk', '    kkkkkkccck', '    kcccckkcck', '    kccckkccck', '   kwwwkkkwwwkk', '   kkkkkkkkkkkk'], {
  k: '#142440',
  b: '#423444',
  d: '#231f31',
  a: '#765661',
  s: '#ffc687',
  w: '#ffffff',
  y: '#304d7c',
  Y: '#6d95d1',
  h: '#b5d7ff',
  o: '#ffffff',
  c: '#294773'
});
const locationPin = sprite(['    kkkkkkk    ', '  kkrrrrrrrkk  ', ' krraaaaaaarrk ', ' krarrwwwwrrdk ', 'kraarwwwwwwrdkk', 'krarrwwwwwwrddk', 'krrrwwwwwwwrddk', 'krrrrwwwwwrrddk', ' krrrrwwwrrddk ', ' krrrrrrrrrddk ', '  krrrrrrrddk  ', '   krrrrrddk   ', '    krrrddk    ', '     krddk     ', '      kdk      ', '       k       '], {
  k: '#172e4d',
  r: '#ff5145',
  a: '#ffab75',
  w: '#ffffff',
  d: '#c32e44'
});
const boxIcon = sprite(['    kkkkkkk   ', '    kwwwwwk   ', '    kwrwrwk   ', '    kwwrwwk   ', '  kkkwwwwwkkk ', ' kyykwwwwwkyyk', 'kyykkkkkkkkkyk', 'kyyyyyyyyyyyyk', 'kkkkkkkkkkkkkk', 'kmmmmmmmmmmmmk', 'kmwwwwwwwwwwmk', 'kmwwwwwwwwwwmk', 'kmmmmmmmmmmmmk', 'kkkkkkkkkkkkkk'], {
  k: '#152b48',
  w: '#ffffff',
  y: '#92b5e2',
  r: '#ee6150',
  m: '#335786'
});

/* ── 05  지도 그리기, 거리 지도 전환, 마커 조작 ── */
/* Neighborhood map. The illustrated base deliberately contains no real street data.
   The marker layer uses Web Mercator coordinates in both display modes. */
(() => {
  const navy = '#0e2447',
    mint = '#142f58';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const project = (lat, lon) => [(lon + 180) / 360, .5 - Math.asinh(Math.tan(clamp(lat, -85, 85) * Math.PI / 180)) / (2 * Math.PI)];
  const unproject = (x, y) => [Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI, (x * 360 % 360 + 360) % 360 - 180];
  function seed(a, b) {
    let r = a * 374761393 + b * 668265263 + 5124523 | 0;
    return () => {
      r = Math.imul(r ^ r >>> 13, 1274126177);
      r ^= r >>> 16;
      return (r >>> 0) / 4294967296;
    };
  }
  function village(canvas, w, h, x, y, scale) {
    const pix = clamp(scale * 1.7, .85, 3.4);
    canvas.width = Math.ceil(w / pix);
    canvas.height = Math.ceil(h / pix);
    const g = canvas.getContext('2d'),
      width = canvas.width,
      height = canvas.height;
    const rect = (x, y, w, h, c) => {
      g.fillStyle = c;
      g.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
    };
    rect(0, 0, width, height, '#f5f8fd');
    g.translate(Math.round(width / 2 + x / pix), Math.round(height / 2 + y / pix));
    g.rotate(-.16);
    const sx = -(x * .9872 - y * .1593) / pix,
      sy = -(y * .9872 + x * .1593) / pix;
    const hw = width * .52 + height * .085 + 50,
      hh = height * .52 + width * .085 + 50;
    const left = Math.floor((sx - hw) / 82),
      right = Math.ceil((sx + hw) / 82);
    const top = Math.floor((sy - hh) / 64),
      bottom = Math.ceil((sy + hh) / 64);
    function tree(x, y, alt) {
      rect(x - 2, y, 6, 4, '#7192bc');
      rect(x - 4, y - 1, 7, 3, '#5376a0');
      rect(x - 3, y - 3, 6, 5, alt ? '#89a8cd' : '#7b9ec8');
      rect(x - 2, y - 4, 4, 2, alt ? '#c3d9ee' : '#a3bfdf');
      rect(x - 2, y - 2, 2, 1, '#d1e4ff');
    }
    function house(x, y, w, h, r) {
      const pick = Math.floor(r() * 9);
      const shade = ['#c3d0d0', '#c4d5de', '#c1d4d9', '#c3d0d0', '#c5d4d6', '#bdcce1', '#adbfd8', '#c5ced6', '#bdcedc'][pick];
      const roof = ['#ffffff', '#ffffff', '#f3f8ff', '#ffffff', '#ffffff', '#ffffff', '#e4effb', '#f6faff', '#e7f2ff'][pick];
      rect(x + 2, y + 3, w, h, '#c7d2e3');
      rect(x, y, w, h + 1, shade);
      rect(x + 1, y - 1, w - 2, h - 1, '#ffffff');
      rect(x + 2, y, w - 3, h - 3, roof);
      if (w > 13) rect(x + 3, y + 1, 4, 3, shade);
      if (h > 10) rect(x + w - 5, y + h - 6, 3, 2, '#f2f6f3');
    }
    function park(x, y, r) {
      rect(x, y, 70, 52, '#c6d7ec');
      rect(x + 1, y + 2, 68, 48, '#e1edf9');
      rect(x + 33, y, 4, 52, '#ffffff');
      rect(x, y + 24, 70, 4, '#ffffff');
      if (r() < .5) {
        rect(x + 8, y + 6, 18, 14, '#7394c3');
        rect(x + 10, y + 8, 14, 10, '#8eb5e1');
        rect(x + 12, y + 9, 5, 1, '#d9ebfc');
      } else {
        rect(x + 5, y + 4, 23, 17, '#ffffff');
        rect(x + 6, y + 5, 21, 15, '#7d9dc6');
        rect(x + 16, y + 5, 1, 15, '#ffffff');
      }
      for (let i = 0; i < 17; i++) {
        let a = 5 + r() * 59,
          b = 5 + r() * 42;
        if (a > 31 && a < 40 || b > 19 && b < 32 || a < 31 && b < 26) continue;
        tree(x + a, y + b, r() < .5);
      }
      tree(x + 8, y + 43, 1);
      tree(x + 61, y + 7, 0);
      tree(x + 44, y + 17, 0);
    }
    for (let i = left; i <= right; i++) for (let j = top; j <= bottom; j++) {
      const x = i * 82 - 39,
        y = j * 64 - 30,
        r = seed(i, j);
      const lane = i % 3 === 0 ? 10 : 7,
        road = j % 3 === 1 ? 10 : 7;
      rect(x - 1, y, lane + 2, 65, '#bbcce1');
      rect(x, y, lane, 65, '#ffffff');
      rect(x, y - 1, 83, road + 2, '#bbcce1');
      rect(x, y, 83, road, '#ffffff');
      rect(x, y, lane, road + 1, '#ffffff');
      if (road === 10) rect(x + lane + 2, y + 4, 82 - lane - 4, 2, '#d2deef');
      if (lane === 10) rect(x + 4, y + road + 2, 2, 64 - road - 4, '#d2deef');
      if (r() < .21 || i === 0 && j === 0) {
        park(x + 11, y + 11, r);
        continue;
      }
      rect(x + lane + 1, y + 33, 81 - lane, 3, '#ffffff');
      rect(x + 43, y + road + 1, 3, 63 - road, '#ffffff');
      for (let u = 0; u < 2; u++) for (let v = 0; v < 2; v++) {
        const a = x + 14 + 34 * u,
          b = y + 14 + v * 25;
        if (r() > .48) {
          house(a, b, 24 + r() * 4, 12 + r() * 4, r);
          if (r() > .55) tree(a + 24, b + 14, 0);
        } else {
          house(a, b, 10 + r() * 3, 14 + r() * 3, r);
          house(a + 15, b + 2, 11 + r() * 2, 11 + r() * 4, r);
        }
      }
      if (r() < .6) tree(x + 13, y + 56, 1);
      if (r() < .6) tree(x + 75, y + 15, 0);
    }
    const river = x => Math.round((-86 + Math.sin((x + 45) / 83) * 26 + Math.cos(x / 40) * 4) / 2) * 2;
    const bankA = left * 82 - 40,
      bankB = (right + 1) * 82;
    for (const [size, color] of [[26, '#b2cbe9'], [21, '#e6f1ff'], [19, '#83a5d2'], [17, '#c2dcf7']]) {
      g.beginPath();
      g.fillStyle = color;
      for (let ix = bankA; ix <= bankB; ix += 2) g.lineTo(ix, river(ix) - size);
      for (let ix = bankB; ix >= bankA; ix -= 2) g.lineTo(ix, river(ix) + size);
      g.closePath();
      g.fill();
    }
    for (let ix = bankA; ix < bankB; ix += 2) {
      const r = seed(ix, 640);
      if (r() < .19) rect(ix, river(ix) - 13 + r() * 26, 2 + 4 * r(), 1, '#e8f2ff');
    }
    for (let i = left; i <= right; i++) {
      const x = i * 82 - 39,
        y = river(x);
      for (let a = 0; a < 7; a++) {
        const tx = x + 18 + a * 9;
        tree(tx, river(tx) + (a % 2 ? -23 : 23), a % 3);
      }
      rect(x - 1, y - 29, 12, 58, '#afbac3');
      rect(x, y - 29, 10, 58, '#ffffff');
      rect(x + 4, y - 26, 2, 52, '#d2deef');
    }
  }
  function mountMap(container, {
    lat,
    lon,
    points = [],
    onPick,
    onMove,
    online = false
  }) {
    const wrap = document.createElement('div');
    wrap.className = 'vz-map';
    wrap.innerHTML = `
    <canvas class="vz-base" aria-hidden="true"></canvas><div class="vz-tiles" aria-hidden="true"></div>
    <svg class="vz-lines" aria-hidden="true"></svg><div class="vz-markers"><div class="vz-home"><span>내 위치</span></div></div>
    <div class="vz-tools"><button type="button" aria-label="지도 확대">+</button><button type="button" aria-label="지도 축소">−</button><button type="button" aria-label="지도 전체 보기" title="지도 전체 보기"><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2" fill="none"><circle cx="10" cy="10" r="6"/><path d="M10 0v4m0 12v4M0 10h4m12 0h4"/><circle cx="10" cy="10" r="1"/></svg></button></div>
    <div class="vz-tag">모의 배경 지도</div>`;
    const original = container.style.position;
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    container.append(wrap);
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', '내 위치 및 주변 투표소 지도');
    const get = q => wrap.querySelector('.vz-' + q),
      home = get('home'),
      base = get('base'),
      tiles = get('tiles'),
      markers = get('markers'),
      tag = get('tag'),
      lines = get('lines');
    const pins = points.map(([name], i) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'vz-pin';
      el.title = name;
      el.setAttribute('aria-label', i + 1 + '번 ' + name + ' 입구로 이동');
      el.innerHTML = `<svg width="42" height="51" viewBox="0 0 42 51" aria-hidden="true"><g shape-rendering="crispEdges"><path fill="#ffffff" d="M9 0h24v3h6v6h3v21h-3v6h-6v3h-3v3h-3v3h-3v6h-6v-6h-3v-3h-3v-3H9v-3H3v-6H0V9h3V3h6Z"/><path class="vz-face" fill="${mint}" d="M9 3h24v3h3v3h3v21h-3v3h-6v3h-3v3h-3v3h-6v-3h-3v-3h-3v-3H6v-3H3V9h3V6h3Z"/><path fill="#5076aa" d="M6 9h3V6h21v3H9v6H6Z"/><path fill="#0e2447" d="M36 12h3v18h-3v3h-6v3h-3v3h-3v3h-6v-3h3v-3h3v-3h3v-3h6v-3h3Z"/></g><text x="21" y="27" fill="#ffffff" font-size="21" font-weight="900" text-anchor="middle" font-family="monospace">${i + 1}</text></svg>`;
      el.onclick = () => onPick?.(i);
      markers.append(el);
      return el;
    });
    const [more, less, reset] = get('tools').children;
    const coords = [project(lat, lon), ...points.map(p => project(p[1], p[2]))];
    let w,
      h,
      z = 15,
      baseZ,
      baseX,
      baseY,
      cx,
      cy,
      frame,
      closed = false,
      failed = false;
    function fit() {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (!w || !h) return;
      const xs = coords.map(p => p[0]),
        ys = coords.map(p => p[1]);
      let minX = Math.min(...xs),
        maxX = Math.max(...xs),
        minY = Math.min(...ys),
        maxY = Math.max(...ys);
      const fitX = Math.max(w - 118, 40) / Math.max(maxX - minX, 1e-10);
      const fitY = Math.max(h - 138, 40) / Math.max(maxY - minY, 1e-10);
      z = baseZ = clamp(Math.floor(Math.log2(Math.min(fitX, fitY) / 256)), 1, 17);
      cx = baseX = (minX + maxX) / 2 + 15 / (256 * 2 ** z);
      cy = baseY = (minY + maxY) / 2;
      draw();
    }
    const cache = new Map();
    let showing = false;
    function streetMap(left, top) {
      const active = new Set(),
        n = 2 ** z;
      let ready = true;
      for (let i = Math.floor(left / 256); i < Math.ceil((left + w) / 256); i++) for (let j = Math.floor(top / 256); j < Math.ceil((top + h) / 256); j++) {
        const key = z + '/' + i + '/' + j;
        active.add(key);
        if (j < 0 || j >= n) {
          ready = false;
          continue;
        }
        let tile = cache.get(key);
        if (!tile) {
          tile = new Image(256, 256);
          tile.alt = '';
          tile.draggable = false;
          tile.onload = queue;
          tile.onerror = () => {
            failed = true;
            queue();
          };
          tile.src = 'https://tile.openstreetmap.org/' + z + '/' + (i % n + n) % n + '/' + j + '.png';
          cache.set(key, tile);
          tiles.append(tile);
        }
        tile.style.left = Math.round(i * 256 - left) + 'px';
        tile.style.top = Math.round(j * 256 - top) + 'px';
        if (!tile.complete || !tile.naturalWidth) ready = false;
      }
      for (const [key, tile] of cache) if (!active.has(key)) {
        tile.onload = tile.onerror = null;
        tile.remove();
        cache.delete(key);
      }
      return ready;
    }
    function draw() {
      if (closed || !w || !h) return;
      const world = 256 * 2 ** z,
        left = cx * world - w / 2,
        top = cy * world - h / 2;
      const ready = online === true && !failed && streetMap(left, top);
      if (!ready && online) tag.textContent = failed ? '모의 배경 지도 · 거리 지도 연결 실패' : '모의 배경 지도 · 거리 지도 로딩 중';
      if (ready !== showing) {
        showing = ready;
        tag.innerHTML = ready ? '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>' : failed ? '모의 배경 지도 · 거리 지도 연결 실패' : '모의 배경 지도';
      }
      tiles.style.visibility = ready ? 'visible' : 'hidden';
      if (!ready) village(base, w, h, (baseX - cx) * world, (baseY - cy) * world, 2 ** (z - baseZ));
      more.disabled = z >= 19;
      less.disabled = z <= 1;
      const occupied = [];
      let links = '';
      coords.forEach(([px, py], i) => {
        const x = Math.round(px * world - left),
          y = Math.round(py * world - top);
        const el = i === 0 ? home : pins[i - 1];
        let bx = x,
          by = y;
        if (i > 0 && x >= -30 && x < w + 30 && y >= -10 && y < h + 45) {
          let best = Infinity;
          for (let r = 0; r <= 4; r++) for (let k = 0; k < (r ? 12 : 1); k++) {
            const a = x + Math.round(44 * r * Math.cos(k * Math.PI / 6)),
              b = y + Math.round(49 * r * Math.sin(k * Math.PI / 6));
            const overlap = occupied.filter(([u, v]) => Math.abs(a - u) < 45 && Math.abs(b - 26 - v) < 51).length;
            const edge = a < 24 || a > w - 24 || b < 55 || b > h - 8 || a > w - 74 && b > h - 124 || a < 106 && b > h - 33;
            const penalty = r + 20 * overlap + (edge ? 10 : 0);
            if (penalty < best) {
              bx = a;
              by = b;
              best = penalty;
            }
          }
          if (x !== bx || y !== by) links += '<path d="M' + x + ' ' + y + 'L' + bx + ' ' + by + '" stroke="#0e2447" stroke-width="2" stroke-dasharray="3 3"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="#0e2447"/>';
        }
        occupied.push([bx, by + (i ? -26 : 10)]);
        el.style.left = bx + 'px';
        el.style.top = by + 'px';
      });
      lines.innerHTML = links;
    }
    function queue() {
      if (!closed && !frame) frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    }
    function zoom(d, x = w / 2, y = h / 2) {
      let next = clamp(z + d, 1, 19);
      const delta = (2 ** -z - 2 ** -next) / 256;
      cx += (x - w / 2) * delta;
      cy = clamp(cy + (y - h / 2) * delta, 0, 1);
      z = next;
      queue();
    }
    more.onclick = () => zoom(1);
    less.onclick = () => zoom(-1);
    reset.onclick = fit;
    wrap.onwheel = e => {
      e.preventDefault();
      const box = wrap.getBoundingClientRect();
      zoom(e.deltaY < 0 ? 1 : -1, e.clientX - box.left, e.clientY - box.top);
    };
    let drag;
    wrap.onpointerdown = e => {
      if (e.button !== 0 || drag || e.target.closest('button,a')) return;
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        cx,
        cy,
        moved: false
      };
      wrap.setPointerCapture(e.pointerId);
    };
    wrap.onpointermove = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) < 5 && !drag.moved) return;
      drag.moved = true;
      cx = drag.cx - dx / (256 * 2 ** z);
      cy = clamp(drag.cy - dy / (256 * 2 ** z), 0, 1);
      queue();
    };
    wrap.onpointerup = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const tap = !drag.moved;
      drag = null;
      if (tap && onMove) {
        const box = wrap.getBoundingClientRect();
        onMove(...unproject(cx + (e.clientX - box.left - w / 2) / (256 * 2 ** z), cy + (e.clientY - box.top - h / 2) / (256 * 2 ** z)));
      }
    };
    wrap.onlostpointercapture = wrap.onpointercancel = e => {
      if (drag?.id === e.pointerId) drag = null;
    };
    const resize = new ResizeObserver(() => {
      if (w !== wrap.clientWidth || h !== wrap.clientHeight) fit();
    });
    resize.observe(wrap);
    fit();
    return () => {
      closed = true;
      resize.disconnect();
      cancelAnimationFrame(frame);
      wrap.remove();
      container.style.position = original;
    };
  }
  window.mountMap = mountMap;
})();

/* ── 06  거리·투표소·기표소의 입체 장면과 시점 이동 ── */
/* Originals drawn as solid blocks in world space. +Z is the direction of travel. */
(() => {
  const shades = new Map();
  function tint(hex, f) {
    const key = hex + f;
    if (shades.has(key)) return shades.get(key);
    const n = parseInt(hex.slice(1), 16),
      c = k => Math.min(255, Math.round((n >> k & 255) * f));
    const rgb = 'rgb(' + c(16) + ',' + c(8) + ',' + c(0) + ')';
    shades.set(key, rgb);
    return rgb;
  }
  function world(canvas, {
    step = 0,
    name = '우리 동네',
    variant = 0,
    yaw = 0,
    deskLabel = '본인 확인'
  } = {}) {
    const ctx = canvas.getContext('2d'),
      W = canvas.width,
      H = canvas.height;
    if (!W || !H) return;
    const mix = (a, b, t) => a + (b - a) * t,
      cut = t => Math.max(0, Math.min(1, t));
    const s = Math.max(0, Math.min(4, step)),
      i = Math.min(3, Math.floor(s)),
      t = s - i;
    const k = (...a) => mix(a[i], a[i + 1], t);
    const x0 = 3.25 * cut((s - 3) * 2.6),
      y0 = k(2, 1.85, 1.69, 1.52, 1.52) + Math.sin(s * 4 * Math.PI) * .042;
    const z0 = i === 3 ? 4.65 + 5.1 * cut((t - .36) / .64) : k(-20.6, -10.8, -4.9, 4.65, 9.75);
    const aim = yaw + (s > 3 ? .36 * Math.sin(Math.PI * cut(t * 1.65)) : 0),
      cs = Math.cos(aim),
      sn = Math.sin(aim);
    const F = Math.min(H * k(1.02, 1, .85, .88, .85), W * 1.18),
      mid = W * .5;
    const horizon = H * k(.536, .618, .633, .433, .548);
    const v = Math.abs(parseInt(variant) || 0) % 3,
      blue = ['#122e5d', '#142c51', '#1a3c6d'][v],
      brick = ['#ecf3fa', '#ffffff', '#e4eefc'][v];
    const wood = '#2a446a',
      milk = '#ffffff',
      ink = '#0f2649',
      steel = '#344f78';
    let seed = 14 + Array.from(name).reduce((sum, c) => sum + c.charCodeAt(0), 0);
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    function point(x, y, z) {
      x -= x0;
      z -= z0;
      const d = x * sn + z * cs;
      return [mid + F * (x * cs - z * sn) / d, horizon + F * (y0 - y) / d, d];
    }
    // Clip polygons that cross the near plane while walking between objects.
    function face(a, b, c, d, col) {
      let p = [a, b, c, d];
      if (a[2] < .035 || b[2] < .035 || c[2] < .035 || d[2] < .035) {
        const out = [];
        let prev = d;
        for (const q of p) {
          if (q[2] < .035 !== prev[2] < .035) {
            const f = (.035 - prev[2]) / (q[2] - prev[2]);
            out.push([mid + mix((prev[0] - mid) * prev[2], (q[0] - mid) * q[2], f) / .035, horizon + mix((prev[1] - horizon) * prev[2], (q[1] - horizon) * q[2], f) / .035, .035]);
          }
          if (q[2] >= .035) out.push(q);
          prev = q;
        }
        if (out.length < 3) return;
        p = out;
      }
      if (p.every(q => q[0] < 0) || p.every(q => q[0] > W) || p.every(q => q[1] < 0) || p.every(q => q[1] > H)) return;
      ctx.beginPath();
      ctx.moveTo(p[0][0], p[0][1]);
      for (let j = 1; j < p.length; j++) ctx.lineTo(p[j][0], p[j][1]);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
    }
    // Cuboids are specified by their lower, nearest, left corner and dimensions.
    function box(x, y, z, w, h, d, color) {
      const X = x + w,
        Y = y + h,
        Z = z + d;
      if (Z < z0 - .05) return;
      const a = point(x, y, z),
        b = point(X, y, z),
        c = point(X, Y, z),
        e = point(x, Y, z);
      if (d > 0) {
        const A = point(x, y, Z),
          B = point(X, y, Z),
          C = point(X, Y, Z),
          E = point(x, Y, Z);
        if (Y < y0) face(e, c, C, E, tint(color, 1.14));
        if (y > y0) face(a, b, B, A, tint(color, .62));
        if (X < x0) face(b, c, C, B, tint(color, .77));
        if (x > x0) face(a, e, E, A, tint(color, .83));
      }
      if (z >= z0 && h > 0) face(a, b, c, e, color);
    }
    function flat(x, y, z, w, d, col) {
      face(point(x, y, z), point(x + w, y, z), point(x + w, y, z + d), point(x, y, z + d), col);
    }
    function rect(x, y, z, w, h, col) {
      box(x, y, z, w, h, 0, col);
    }
    function text(str, x, y, z, w, h, color) {
      if (z <= z0) return;
      const p = point(x, y, z),
        l = point(x - w / 2, y, z),
        r = point(x + w / 2, y, z);
      if (l[2] < .08 || r[2] < .08 || l[0] > W || r[0] < 0) return;
      ctx.save();
      ctx.translate(p[0], p[1]);
      ctx.transform(1, (r[1] - l[1]) / (r[0] - l[0]), 0, 1, 0, 0);
      ctx.fillStyle = color;
      ctx.font = '900 ' + Math.round(F * h / p[2]) + 'px "Noto Sans KR","Malgun Gothic",sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(str, 0, 0, r[0] - l[0]);
      ctx.restore();
    }
    function plant(x, z, r) {
      flat(x - r * 1.5, .02, z - r, 2.4 * r, r * 2, '#a9c0da');
      box(x - .16 * r, 0, z - .16 * r, .32 * r, 2.5 * r, .32 * r, '#223856');
      box(x - .08 * r, .43 * r, z - .17 * r, .06 * r, .55 * r, 0, '#6384ac');
      const leaf = () => ['#91b2d9', '#7294bd', '#c7dbf1', '#5577a2', '#eef6ff'][Math.floor(rand() * 5)];
      for (let j = 1; j >= -1; j--) for (let h = 0; h < 3; h++) for (let a = -1; a <= 1; a++) {
        if (h === 2 && (j || a) || h === 1 && a && j) continue;
        let b = (1.12 - h * .1) * r,
          y = (1.55 + h * .8 + rand() * .13) * r;
        box(x + (a - .5) * b, y, z + (j - .5) * b, b + .02, b, b + .02, leaf());
        if (j < 0 || !j && h > 0) for (let q = 0; q < 3; q++) rect(x + (a - .5 + rand() * .76) * b, y + rand() * .8 * b, z + (j - .5) * b - .01, .18 * b, .19 * b, leaf());
      }
    }
    function person(x, z, shirt, hair = '#47302e', clerk = false) {
      const b = (a, y, f, w, h, d, c) => box(x + a, y, z + f, w, h, d, c);
      const skin = '#ffcb9c';
      for (const sign of [-1, 1]) {
        b(sign * .117 - .096, 0, 0, .192, .65, .25, ink);
        b(sign * .117 - .1, 0, -.08, .2, .115, .35, '#293443');
      }
      b(-.26, .61, -.045, .52, .62, .32, shirt);
      b(-.093, 1.10, -.049, .186, .13, 0, milk);
      for (const sign of [-1, 1]) {
        const a = sign * .345;
        b(a - .085, .84, -.045, .17, .36, .31, shirt);
        b(a - .085, clerk ? .89 : .71, clerk ? -.35 : -.05, .17, .16, clerk ? .46 : .25, skin);
        if (clerk) b(sign * .08 - .012, .92, -.051, .024, .31, 0, '#2d5e97');
      }
      if (clerk) {
        b(-.099, .93, -.055, .198, .13, 0, milk);
        b(-.086, .99, -.057, .054, .05, 0, '#62bbcc');
        b(-.01, 1.009, -.057, .085, .014, 0, steel);
      }
      b(-.32, 1.28, -.065, .64, .51, .47, hair);
      b(-.288, 1.23, -.187, .576, .538, .44, skin);
      b(-.32, 1.698, -.213, .64, .152, .59, hair);
      b(-.32, 1.56, -.212, .089, .195, .089, hair);
      b(.2, 1.655, -.213, .12, .098, .089, hair);
      b(.04, 1.64, -.213, .12, .093, .06, hair);
      for (const sign of [-1, 1]) {
        let a = sign * .133;
        b(a - .027, 1.439, -.2, .054, .10, .012, '#222a3b');
        b(a - .06, 1.578, -.2, .12, .023, .012, hair);
        b(sign * .20 - .042, 1.38, -.2, .084, .039, .01, '#f59d80');
      }
      if (clerk && x < 0) {
        for (let a of [-.241, .031]) {
          b(a, 1.407, -.216, .21, .021, .01, ink);
          b(a, 1.55, -.216, .21, .021, .01, ink);
          b(a, 1.407, -.216, .02, .15, .01, ink);
          b(a + .19, 1.407, -.216, .02, .15, .01, ink);
        }
        b(-.04, 1.485, -.216, .08, .023, .01, ink);
      }
      if (clerk && x > 0) {
        b(-.26, 1.79, -.191, .35, .12, .25, hair);
        b(-.32, 1.31, -.215, .07, .32, .108, hair);
        b(.27, 1.31, -.215, .07, .39, .075, hair);
      }
      if (!clerk) {
        b(-.17, .93, -.055, .34, .14, .012, milk);
        text('안 내', x, .997, z - .068, .3, .105, ink);
      }
      b(-.054, 1.322, -.202, .108, .024, .012, '#934832');
      if (clerk) {
        b(-.077, 1.34, -.202, .024, .023, .012, '#934832');
        b(.054, 1.34, -.202, .023, .023, .012, '#934832');
      }
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, '#dcecff');
    sky.addColorStop(1, '#ffffff');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    function outside() {
      for (let j = -3; j <= 3; j++) {
        const x = j * 18 - 3 + Math.sin(j * 3.7) * 7,
          y = 13 + rand() * 9 + Math.sin(j * 5) * 3,
          z = 26 + rand() * 8;
        box(x, y, z, 12, 1.7, 4, '#ffffff');
        box(x + 2, y + 1, z, 6, 2.4, 4, '#ffffff');
      }
      flat(-80, -.01, -28, 160, 65, '#f6faff');
      flat(-55, 0, -21, 110, 6.6, '#92a5bd');
      flat(-55, .003, -15.55, 110, .12, '#e4edf9');
      flat(-55, .003, -14.4, 110, 1.8, '#d4dfef');
      for (let j = -3; j <= 3; j++) flat(j * .66 - .211, .011, -20, .422, 5.1, '#ffffff');
      flat(-2.49, .009, -14.4, 4.98, 15, '#7e96b7');
      for (let j = 0; j < 22; j++) for (let a = -4; a <= 4; a++) flat(a * .55 - .27, .017, -14.4 + j * .67, .542, .661, ['#f9fbff', '#ffffff', '#f2f7fc', '#ffffff'][Math.floor(rand() * 4)]);
      for (let sign of [-1, 1]) {
        flat(sign * 2.5 - .12, .025, -13, .24, 13, '#ffffff');
        for (let j = 0; j < 70; j++) {
          let x = sign * (2.8 + rand() * 12);
          flat(x, .012, -rand() * 12, .16 + rand() * .19, .09, rand() > .5 ? '#d1e4ff' : '#ccdff4');
        }
      }
      for (let j = -6; j <= 6; j++) {
        const h = 6 + rand() * 5,
          x = j * 6;
        box(x, 0, 10, 5.8, h, 5, '#e4eff9');
        for (let n = 0; n < 3; n++) for (let r = 0; r < 6 && h > r * 1.95 + 1.76; r++) rect(x + .48 + n * 1.8, h - 1.75 - r * 1.95, 9.9, 1.25, .98, '#9bb8db');
      }
      const shade = '#4648672d';
      flat(-3.6, .036, -1.46, 7.1, 1.41, shade);
      flat(-2.58, .036, -2.32, 1.01, .58, shade);
      flat(1.22, .036, -2.42, 1.28, .43, shade);
      flat(1.48, .036, -8.43, 3.5, 2.89, shade);
      flat(.91, .036, -7.75, .57, 1.41, shade);
      flat(1.71, .036, -11.52, 2.51, 1.81, shade);
      flat(1.17, .036, -11.1, .54, .94, shade);
      for (let sign of [-1, 1]) flat(sign * 3.02 - 1.41, .036, -13.28, 1.94, 1.42, shade);
      // A civic center, a neighborhood hall and a low-rise school use different silhouettes.
      const floors = v === 0 ? 2 : v === 1 ? 3 : 2;
      const upper = 7.8 + (floors - 2) * 3.6;
      box(-12, 0, .27, 24, upper, 4, brick);
      for (let j = 0; j < floors; j++) {
        let y = .74 + j * 3.6;
        for (let sign of [-1, 1]) for (let a = 0; a < 3; a++) {
          const x = sign * (4.7 + 2.96 * a) - 1.16;
          box(x - .09, y - .19, .03, 2.5, 2.42, .25, milk);
          for (let f = 0; f < 3; f++) {
            rect(x + f * .79, y, .02, .724, 2.105, '#385480');
            rect(x + f * .79, y, .019, .724, 1.545, '#668bb9');
            rect(x + f * .79, y + 1.6, .019, .724, .32, '#9abde6');
            rect(x + f * .79 + .08, y + .11, .018, .063, .88, '#cadffa');
          }
          box(x - .15, y - .19, -.16, 2.62, .154, .3, milk);
        }
        box(-12.2, y + 2.83, -.01, 24.4, .27, .47, milk);
      }
      box(-12.23, upper - .05, -.09, 24.46, .29, .65, steel);
      if (v === 2) {
        for (let k = 0; k < 5; k++) box(-6.25 + k * 1.1, 7.8 + k * .47, -.25, 12.5 - k * 2.2, .5, .87, blue);
      }
      if (v === 1) {
        for (let k = -2; k <= 2; k++) rect(k * .94 - .407, 8.57, -.02, .814, 2.36, '#7a9ec7');
      }
      box(-3.15, 0, 0, 6.3, 8.49, .6, '#ffffff');
      box(-3.25, 8.42, -.13, 6.5, .25, .8, steel);
      for (let j = -2; j <= 2; j++) rect(j * .94 - .407, 4.54, -.02, .814, 2.53, '#729acc');
      box(-2.67, 5.37, -.32, 5.34, 1.11, .36, milk);
      text(name, 0, 5.92, -.34, 5, .465, ink);
      box(-2.26, 0, -.15, 4.52, 3.22, .17, steel);
    }
    function inside() {
      seed = 142;
      flat(-11, 0, -.15, 22, 15, '#a0b3cb');
      flat(-11, 3.72, -.15, 22, 15, '#ffffff');
      for (let i = -9; i < 10; i++) for (let j = 0; j < 12; j++) flat(i * 1.2, .004, j * 1.2 - .14, 1.19, 1.19, (i + j) % 2 ? '#f3f7fc' : '#ffffff');
      for (let i = -2; i < 3; i++) for (let j = 0; j < 4; j++) box(i * 3 - .86, 3.65, j * 3.1 + 2, 1.72, .07, .48, '#fffffd');
      box(-10, 0, 14.05, 20, 4, .2, '#f9fbff');
      box(-10, 0, 13.91, 20, 1.2, .17, '#b8cde6');
      box(-10, 1.17, 13.85, 20, .12, .2, wood);
      for (let a = -2; a < 3; a++) {
        const x = a * 3.4;
        box(x - 1.37, 1.46, 13.98, 2.74, 1.83, .11, milk);
        for (let j = 0; j < 3; j++) {
          rect(x - 1.29 + j * .88, 1.54, 13.96, .828, 1.67, '#abc8ec');
          rect(x - 1.29 + j * .88, 1.54, 13.95, .828, .52 + rand() * .32, '#a1bddd');
        }
      }
      for (let sign of [-1, 1]) {
        const x = sign < 0 ? -8.4 : 8;
        box(x, 0, 0, .4, 3.73, 14, '#e8eff7');
        box(x - .07, 0, 0, .54, 1.24, 14, '#c3d8ed');
      }
      for (let x of [-4.6, -2.55, 5.3, 3.25]) {
        const z = 11.88;
        flat(x - 1.19, .015, z - .43, 2.12, 1.65, '#54413d22');
        box(x - .93, .11, z, 1.86, 2.23, 1.5, '#526485');
        for (let j = 0; j < 10; j++) box(x - .83 + j * .166, .29, z - .07 - j % 2 * .05, .17, 1.88, .15, j % 2 ? '#162f57' : '#294a7a');
        box(x - .957, 2.105, z - .145, 1.914, .45, 1.62, milk);
        for (const sign of [-1, 1]) box(x + sign * .883 - .071, 0, z - .14, .142, 2.18, 1.62, '#ffffff');
        text('기 표 소', x, 2.32, z - .15, 1.47, .279, ink);
      }
      if (z0 < 7.7) {
        flat(-3.23, .015, 5.75, 6.15, 1.91, '#54413d24');
        box(-2.74, 0, 7.43, 5.2, 1.14, .3, '#b4c7d5');
        person(-1.92, 7.09, '#23446f', '#2c3546', true);
        person(1.92, 7.09, '#375886', '#362d31', true);
        person(0, 7.09, '#284c7d', '#33273a', true);
        box(-2.86, 0, 5.97, 5.72, .834, .99, '#e9f2fc');
        box(-2.96, .8, 5.9, 5.92, .088, 1.04, '#ffffff');
        for (let x of [-1.92, 0, 1.92]) {
          box(x - .42, .891, 6.36, .84, .026, .41, '#405776');
          flat(x - .403, .919, 6.37, .806, .383, milk);
          flat(x - .006, .92, 6.37, .012, .383, '#c2cfe1');
          for (let j = 0; j < 5; j++) flat(x - .36, .923, 6.42 + j * .063, .31, .009, '#96b4cb');
          box(x + .45, .89, 6.34, .026, .02, .318, blue);
          box(x - .49, .89, 6.19, .98, .24, .094, milk);
          text(x === 0 ? deskLabel : x < 0 ? '안 내' : '투표용지 교부', x, 1.007, 6.175, .847, .127, ink);
        }
        box(-.88, .178, 5.95, 1.76, .51, .03, blue);
        text('신분증을 보여 주세요', 0, .425, 5.94, 1.58, .158, milk);
      }
    }
    function near() {
      seed = 435;
      for (let sign of [-1, 1]) {
        box(sign * 2.79 - .26, 0, -1.11, .52, 3.35, 1.21, '#f0f6ff');
        box(sign * 1.76 - .46, .03, -.23, .92, 2.97, .1, '#6284b1');
        for (let j = 0; j < 3; j++) rect(sign * 1.76 - .35, 1.84 + j * .09, -.24, .7, .026, '#b0ccea');
        box(sign * 1.39 - .046, 0, -.25, .092, 3.08, .124, milk);
        box(sign * 1.27 - .036, .88, -.34, .072, .7, .14, milk);
      }
      box(-3.55, 4.04, -1.44, 7.1, .18, 1.62, milk);
      box(-3.46, 3.076, -1.36, 6.92, .98, 1.52, blue);
      text('투  표  소', 0, 3.56, -1.38, 5.4, .69, '#ffffff');
      flat(-1.27, .023, -1.83, 2.54, 1.6, '#5377a5');
      for (let sign of [-1, 1]) {
        plant(sign * 8.3, -1.88, 1.64);
        for (let j = 0; j < 4; j++) box(sign * (3.67 + j * 1.15) - .59, 0, -2.63, 1.18, .87 + rand() * .13, 1.3, j % 2 ? '#9cbde1' : '#7294bf');
        for (let j = 0; j < 11; j++) {
          const x = sign * (3.15 + j * .395);
          box(x, .91, -2.59, .05, .31, .05, '#29456f');
          box(x - .06, 1.16, -2.65, .19, .18, .19, j % 2 ? '#ffffff' : '#c9daee');
        }
      }
      person(-1.94, -2.1, '#416ca9');
      box(1.65, 0, -2.32, .9, 1.64, .19, wood);
      box(1.69, .31, -2.35, .82, 1.29, .04, milk);
      text('입 구', 2.10, 1.33, -2.37, .76, .245, ink);
      text('←', 2.10, .81, -2.37, .72, .54, blue);
      for (let sign of [-1, 1]) {
        plant(sign * 5.79, -6.06, 1.57);
        box(sign * 3.79 - 1.03, 0, -8.79, 2.06, .52, 4.4, '#6382a8');
        for (let j = 0; j < 5; j++) box(sign * 3.79 - .67, 0, -8.5 + j * .82, 1.34, .58 + rand() * .19, .82, '#acceef');
        plant(sign * 5.78, -10.39, 1.29);
        const x = sign * 3.02;
        for (let j = 0; j < 20; j++) box(x + sign * (.53 + j * .394) - .052, .52, -12.49, .104, .93, .136, steel);
        box(sign < 0 ? -11.9 : 3.37, 1.27, -12.51, 8.53, .12, .15, steel);
        box(sign < 0 ? -11.9 : 3.37, 0, -12.59, 8.53, .567, .48, '#d6e3f4');
        box(x - .457, 0, -12.89, .914, 2.35, 1.04, brick);
        for (let j = 0; j < 8; j++) rect(x - .46, j * .288, -12.91, .92, .023, '#f2f6fc');
        box(x - .56, 2.32, -13, 1.12, .18, 1.27, milk);
        box(x - .387, .62, -13, .774, 1.48, .122, blue);
        ['투', '표', '소'].forEach((f, j) => text(f, x, 1.82 - j * .449, -13.014, .68, .394, milk));
      }
    }
    if (z0 < -.15) outside();
    if (z0 < -.15) {
      const a = point(-1.34, 0, -.15),
        b = point(1.34, 0, -.15),
        c = point(1.34, 3.12, -.15),
        d = point(-1.34, 3.12, -.15);
      if ([a, b, c, d].every(p => p[2] > 0)) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(...a.slice(0, 2));
        for (const q of [b, c, d]) ctx.lineTo(q[0], q[1]);
        ctx.closePath();
        ctx.clip();
        inside();
        ctx.restore();
      } else inside();
      near();
    } else inside();
    ctx.restore();
  }
  window.drawWorld = world;
})();

/* ── 07  게임 상태, 출발 위치와 효과음 ── */
// The game keeps the selected location and practice ballots in memory only.
const $ = q => document.querySelector(q),
  game = $('#game'),
  popup = $('#popup');
const paths = {
  back: 'M14 5l-7 7 7 7M7 12h14',
  right: 'M9 5l7 7-7 7',
  down: 'M5 9l7 7 7-7',
  gps: 'M12 1v4m0 14v4M1 12h4m14 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0l6-6',
  pin: 'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  check: 'M4 12l5 5L20 6',
  start: 'M6 3v18l14-9z',
  left: 'M15 5l-7 7 7 7',
  reset: 'M5 9a8 8 0 1 1 0 7M5 3v6h6',
  stamp: 'M4 21h16M3 17h18v-4l-6-3 1-5a4 4 0 0 0-8 0l1 5-6 3z'
};

function icon(k, size = 22) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k === 'start' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
}

function action(id, title, content, cls = 'btn square') {
  return `<button class="${cls}" data-a="${id}" aria-label="${title}" title="${title}">${content}</button>`;
}
const presets = [
  ['서울 강남구 도곡동', 37.4886, 127.0467],
  ['서울 강남구 역삼동', 37.4993, 127.0376],
  ['서울 송파구 잠실동', 37.5096, 127.087],
  ['서울 서초구 서초동', 37.492, 127.018],
  ['부산 해운대구', 35.166, 129.158],
  ['대구 중구', 35.865, 128.598],
  ['인천 연수구', 37.414, 126.680],
  ['대전 서구', 36.350, 127.378],
  ['광주 서구', 35.153, 126.878],
  ['울산 남구', 35.539, 129.313]
];
// Extra presets generated from the facilities included in the local pack.
const groups = new Map();
for (const s of window.stations.filter(s => /^(경기도|강원특별자치도|충청북도|충청남도|전북특별자치도|경상남도|경상북도|전라남도) /.test(s[3]))) {
  const key = s[3].split(' ').slice(0, 2).join(' ');
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(s);
}
for (const [key, list] of groups) presets.push([key, ...[1, 2].map(i => list.reduce((n, s) => n + s[i], 0) / list.length)]);
let place = presets[0],
  online = false,
  music = true,
  ctx,
  tid,
  release = () => {},
  busy = false,
  screen = '',
  points = [],
  spot,
  sceneStep = 0,
  yaw = 0,
  canvas,
  render,
  epoch = 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function beep(notes = [650, 860]) {
  if (!music || !window.AudioContext) return;
  try {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    notes.forEach((note, i) => {
      const a = ctx.createOscillator(),
        gain = ctx.createGain(),
        t = ctx.currentTime + i * .085;
      a.type = 'square';
      a.frequency.value = note;
      gain.gain.setValueAtTime(.035, t);
      gain.gain.exponentialRampToValueAtTime(.0001, t + .12);
      a.connect(gain).connect(ctx.destination);
      a.start(t);
      a.stop(t + .13);
    });
  } catch (e) {
    music = false;
  }
}

function note(msg) {
  clearTimeout(tid);
  $('#toast').textContent = msg;
  tid = setTimeout(() => $('#toast').textContent = '', 4000);
}

function view(which, html) {
  epoch++;
  release();
  release = () => {};
  busy = false;
  screen = which;
  game.innerHTML = html;
  window.scrollTo(0, 0);
}

function header(i = -1, label = '') {
  return `<header>${i < 0 ? `<div class="brand">${boxIcon}전국동시지방선거</div>` : `<div class="flex">${action('back', '이전 화면', icon('back'))}<span class="brand">${label}</span></div>
 <div class="progress" aria-label="총 5단계 중 ${i + 1}단계">${[0, 1, 2, 3, 4].map(n => '<span class="' + (n < i ? 'done' : n === i ? 'now' : '') + '"></span>').join('')}</div>`}
 <div class="flex">${action('audio', music ? '효과음 끄기' : '효과음 켜기', icon(music ? 'sound' : 'mute'))}${action('help', '게임 안내', '?')}</div></header>`;
}


/* ── 08  시작 화면과 위치 설정 ── */
function home() {
  marks = Array(7).fill(-1);
  active = 0;
  pick = -1;
  view('home', `<section class="home"><canvas id="town" aria-hidden="true"></canvas>${header()}<div class="figure">${walker}</div><div class="floatpin">${locationPin}</div>
 <div class="hero"><h1>${gameTitle()}</h1>
 <div class="panel"><p>어디에서 출발할까요?</p>
 <div class="location">${action('location', '출발 위치 선택', icon('pin', 20) + '<span>' + place[0] + '</span>' + icon('down', 16), 'btn place')}${action('gps', '현재 위치 사용', icon('gps'))}</div>
 ${action('go', '투표소 찾기', '투표소 찾기' + icon('start', 18), 'btn primary')}</div></div></section>`);
  const size = () => {
    const {
      x,
      y,
      s,
      portrait
    } = paintTown($('#town'));
    const figure = $('.figure').style,
      pin = $('.floatpin').style;
    figure.width = s * 37 + 'px';
    figure.left = 'calc(' + x + '% - ' + s * 41 + 'px)';
    figure.top = 'calc(' + y + '% - ' + s * 25 + 'px)';
    pin.width = s * 21 + 'px';
    pin.left = 'calc(' + x + '% - ' + s * 11 + 'px)';
    pin.top = 'calc(' + y + '% - ' + s * 140 + 'px)';
    if (portrait && $('.hero').getBoundingClientRect().bottom > $('.floatpin').getBoundingClientRect().top) pin.visibility = 'hidden';else pin.visibility = 'visible';
  };
  size();
  window.addEventListener('resize', size);
  release = () => window.removeEventListener('resize', size);
}

function dialog(title, content) {
  popup.innerHTML = `<h2 id="popTitle">${title}<button data-a="close" class="close" aria-label="닫기">×</button></h2>` + content;
  if (!popup.open) popup.showModal();
}

function help() {
  dialog('게임 안내', `<p><b>전국동시지방선거의 관내 사전투표</b>를 연습합니다. 후보자와 정당은 모두 가상입니다.</p>
 <ol><li>출발지를 고르고 지도에서 번호를 누르세요.</li><li>화면을 좌우로 끌어 둘러보고 화살표를 눌러 이동하세요. 키보드 방향키도 사용할 수 있어요.</li><li>모의 신분증을 내고 서명한 다음 투표용지 7장을 받으세요.</li><li>책상 위 용지를 누르면 선거 설명이 열려요. 한 칸을 골라 도장을 찍으면 책상으로 돌아옵니다. 실제로는 기표한 용지를 접어 투표함에 넣어야 합니다.</li></ol>
 <p class="small">선거일에는 지정 투표소에서 보통 3장과 4장으로 나눠 받습니다. 세종·제주, 무투표 또는 재·보궐선거 등에 따라 용지 수가 달라질 수 있어요. 관외 사전투표에는 회송용 봉투가 필요합니다.</p>
 <p class="small">제9회 지방선거 사전투표 장소 ${window.stations.length}곳의 예시를 수록했습니다. 좌표는 건물 기준 근삿값이며, 지도 속 가상 지형과 입구·실내는 창작한 장면입니다. 선거제도 설명은 공직선거법 제190조·제190조의2·제191조 등을 참고했습니다. 실제 투표 정보는 <a href="https://www.nec.go.kr/" target="_blank" rel="noopener noreferrer">중앙선거관리위원회</a>에서 확인하세요.</p>
 <button class="btn primary" data-a="close">계속하기</button>`);
}

function choose() {
  dialog('출발 위치 선택', `<label>동네 예시<select id="preset">${presets.map(([name], i) => '<option value="' + i + '" ' + (place === presets[i] ? 'selected' : '') + '>' + name + '</option>').join('')}</select></label>
 <p class="small">위치를 고른 뒤 지도에서 빈 곳을 누르면 출발 지점을 옮길 수 있어요.</p>
 <button class="btn primary" data-a="selectPlace">이 동네에서 출발</button>
 <button class="btn" data-a="gps">${icon('gps')} 현재 위치 사용</button>
 <details><summary>수록된 건물명·주소로 찾기</summary>
 <label for="search">출발지 근처의 건물이나 도로명</label><input type="search" id="search" placeholder="예) 대치, 남부순환로" autocomplete="off">
 <div id="results"></div></details>
 <details><summary>위도·경도로 직접 설정</summary>
 <div class="flex"><label>위도<input id="lat" type="number" step="any" value="${place[1].toFixed(5)}"></label><label>경도<input id="lon" type="number" step="any" value="${place[2].toFixed(5)}"></label></div>
 <button class="btn" data-a="coords">좌표 적용</button></details>
 <p id="err" role="status" class="small"></p>
 <p class="small">출발 위치와 기표 내용은 게임 종료 후 별도로 보관하지 않아요. 수록 장소가 없는 지역에서는 가상 투표소로 연습합니다.</p>`);
  $('#search').oninput = () => {
    const q = $('#search').value.trim().replace(/\s/g, '');
    const results = $('#results');
    results.textContent = '';
    if (!q) return;
    window.stations.forEach(([name, a, b, address]) => {
      if (results.childElementCount >= 8 || !(name + address).replace(/\s/g, '').includes(q)) return;
      const item = document.createElement('button');
      item.type = 'button';
      item.textContent = name + ' · ' + address;
      item.onclick = () => applyPlace([name + ' 부근', a, b]);
      results.append(item);
    });
    if (!results.childElementCount) results.textContent = '수록된 장소가 없어요. 현재 위치나 좌표를 이용해 보세요.';
  };
}

function applyPlace(p, keepOnline = false) {
  if (!inside(p[1], p[2])) {
    if ($('#err')) $('#err').textContent = '국내 좌표를 입력해 주세요. 위도 33~39, 경도 124~132 범위입니다.';else note('국내 좌표를 선택해 주세요.');
    return;
  }
  place = p;
  if (!keepOnline) online = false;
  if (popup.open) popup.close();
  screen === 'map' ? mapScreen() : home();
}

function inside(a, b) {
  return a >= 33 && a <= 39 && b >= 124 && b <= 132;
}

function locate() {
  if (!popup.open) choose();
  const msg = $('#err');
  if (!msg) return;
  const fail = () => {
    msg.textContent = '위치를 확인할 수 없어요. 브라우저의 위치 권한을 확인하거나 동네를 선택하세요.';
  };
  if (!navigator.geolocation) return fail();
  msg.textContent = '현재 위치 확인 중…';
  navigator.geolocation.getCurrentPosition(({
    coords: c
  }) => {
    if (!popup.open || !msg.isConnected) return;
    applyPlace(['내 현재 위치', +c.latitude.toFixed(4), +c.longitude.toFixed(4)]);
  }, fail, {
    timeout: 8500,
    maximumAge: 60000
  });
}

function distance(a, b, x, y) {
  const d = Math.PI / 180;
  return Math.round(12742000 * Math.asin(Math.sqrt(Math.sin((a - x) * d / 2) ** 2 + Math.cos(a * d) * Math.cos(x * d) * Math.sin((b - y) * d / 2) ** 2)));
}


/* ── 09  가까운 투표소 검색과 지도 표시 ── */
function mapScreen() {
  const [name, lat, lon] = place;
  const dist = s => distance(lat, lon, s[1], s[2]);
  points = window.stations.filter(s => dist(s) <= 5000).sort((a, b) => dist(a) - dist(b)).slice(0, 4);
  const fake = !points.length;
  if (fake) points = [['가상 · 새봄초등학교', lat + .003, lon - .004, '모의 투표소 · 체육관'], ['가상 · 한빛주민센터', lat - .0035, lon + .005, '모의 투표소 · 강당'], ['가상 · 푸른문화회관', lat + .0046, lon + .0047, '모의 투표소 · 다목적실']];
  const fmt = d => d < 1000 ? d + ' m' : (d / 1000).toFixed(1) + ' km';
  view('map', `<section class="play">${header(0, '투표소 찾기')}<div class="stage">
 <div class="kicker"><b>01</b> ${fake ? '가상 동네' : '제9회 지방선거 사전투표소 예시'}</div>
 <h2>지도에서 투표소를 골라 보세요</h2>
 <div class="mapgrid"><div class="panel mapwrap" id="map"></div>
 <div class="panel maplist"><div class="flex"><h3>${name}</h3><button class="textbtn" data-a="location">위치 변경</button></div>
 <p class="small">${fake ? '반경 5km 안에 수록된 자료가 없어 가상의 장소를 표시했어요.' : '수록된 장소 중 직선거리 순입니다. 실제 투표소 배정이나 길 안내에는 사용할 수 없어요.'}</p>
 ${points.map(([nm, a, b, address], i) => `<button class="station" data-a="station" data-i="${i}"><b>${i + 1}</b><span>${nm}<small>${address}</small></span><strong>${fmt(dist(points[i]))}</strong>${icon('right', 15)}</button>`).join('')}
 <button class="btn" data-a="online">${online ? '픽셀 지도로 전환' : '실제 거리 지도 켜기'}</button>
 <p class="small">지도를 끌어 이동하고 빈 곳을 눌러 출발점을 옮겨 보세요.</p></div></div></div></section>`);
  release = mountMap($('#map'), {
    lat,
    lon,
    online,
    points,
    onPick: enter,
    onMove: (a, b) => applyPlace(['지도에서 고른 위치', a, b], true)
  });
}
// Each action advances one scene. Indoor actions keep the camera at the desk.

/* ── 10  투표소 이동, 신분증 확인, 모의 서명, 용지 수령 ── */
const tasks = [['거리', '횡단보도를 건너 정문으로 가세요.', '정문으로 이동'], ['정문', '안내판을 따라 투표소 입구로 가세요.', '입구로 이동'], ['입구', '열린 문으로 들어가 본인 확인석으로 가세요.', '투표소 들어가기'], ['본인 확인', '담당자에게 모의 신분증을 건네세요.', '신분증 제출'], ['서명', '본인 확인이 끝났어요. 전자 패드에 서명하세요.', '모의 서명하기'], ['투표용지 교부', '신분증을 돌려받고 투표용지 7장을 받으세요.', '투표용지 받기'], ['기표소 이동', '7장을 모두 받았어요. 기표소 앞으로 가세요.', '기표소로 이동'], ['기표소 앞', '한 명씩 들어가서 비밀을 지켜요.', '기표소 들어가기']];
const camera = [0, 1, 2, 3, 3, 3, 3, 4];

function enter(i) {
  spot = points[i];
  marks = Array(7).fill(-1);
  pick = -1;
  active = 0;
  sceneStep = 0;
  beep([520, 660, 790]);
  worldScreen();
}

function worldScreen() {
  const j = sceneStep < 3 ? 1 : sceneStep < 6 ? 2 : 3,
    [where, prompt, cta] = tasks[sceneStep],
    street = j === 1;
  const label = ['', '투표소 가기', '본인 확인', '기표소 가기'][j];
  view('world', `<section class="play worldplay">${header(j, label)}
 <div class="viewport"><canvas id="world" aria-label="모의 투표소 ${where}"></canvas>
 <span class="sceneBadge">모의 공간 · ${where}</span>
 ${action('left', '왼쪽 보기', icon('left'), 'btn square turn left')}${action('right', '오른쪽 보기', icon('right'), 'btn square turn right')}
 ${street || sceneStep >= 6 ? action('next', cta, '<svg viewBox="0 0 80 64" width="78" height="64"><path fill="#b4d6ff" stroke="#0c2046" stroke-width="4" stroke-linejoin="round" d="M3 34L40 4l37 30v17L40 26 3 51Z"/><path fill="white" stroke="#0c2046" stroke-width="3" stroke-linejoin="round" d="M13 49l27-18 27 18v11L40 44 13 60Z"/></svg>', 'walk') : ''}
 ${street ? '<span class="lookhint">↔  화면을 끌어 둘러보세요</span>' : ''}
 </div>
 <div class="task"><div><div class="kicker"><b>0${j + 1}</b>${spot[0]}</div><h2>${prompt}</h2>
 ${sceneStep === 3 ? '<p>실제 신분증이나 개인정보는 필요 없어요.</p>' : sceneStep === 5 ? '<p>관내 사전투표 · 7장 수령 예시</p>' : ''}</div>
 <button class="btn primary" data-a="next">${cta}${icon('right', 18)}</button></div></section>`);
  canvas = $('#world');
  yaw = 0;
  render = (s = camera[sceneStep]) => drawWorld(canvas, {
    step: s,
    yaw,
    name: spot[0],
    variant: /학교|고교/.test(spot[0]) ? 2 : /센터|구청/.test(spot[0]) ? 1 : 0,
    deskLabel: sceneStep === 5 ? '투표용지 교부' : sceneStep === 4 ? '서 명' : '본인 확인'
  });
  const size = () => {
    const d = Math.min(1.5, window.devicePixelRatio || 1, 1650 / canvas.clientWidth);
    canvas.width = canvas.clientWidth * d;
    canvas.height = canvas.clientHeight * d;
    render();
  };
  size();
  window.addEventListener('resize', size);
  release = () => window.removeEventListener('resize', size);
  let drag = null;
  canvas.onpointerdown = e => {
    if (busy) return;
    drag = [e.clientX, yaw];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = e => {
    if (!drag || busy) return;
    look(drag[1] + (drag[0] - e.clientX) / canvas.clientWidth * 1.55);
  };
  canvas.onlostpointercapture = canvas.onpointerup = canvas.onpointercancel = () => drag = null;
}

function look(x) {
  yaw = Math.min(.5, Math.max(-.5, x));
  render();
}

function card(kind) {
  const fan = ballots.map((b, i) => `<g transform="rotate(${(i - 3) * 10},110,124)"><rect x="68" y="14" width="84" height="114" rx="3" fill="${b.color}" stroke="#192e45" stroke-width="2"/><path d="M80 31h60M80 47h60M80 61h60M80 75h60M80 89h60M80 103h60M80 47v56M122 47v56M140 47v56" stroke="#192e45" stroke-width="2"/></g>`).join('');
  const id = '<rect x="13" y="13" width="194" height="114" rx="9" fill="#faffff" stroke="#172e4c" stroke-width="4"/><path d="M17 22h186v24H17z" fill="#bfd4f1"/><text x="27" y="40" fill="#173357" font-weight="bold" font-size="16">모의 신분증</text><path d="M27 63h78m-78 16h63M27 95h85" stroke="#6885a4" stroke-width="6"/><rect x="136" y="54" width="56" height="61" fill="#a5c2e8"/><rect x="148" y="64" width="32" height="32" fill="#ffbd81"/><path fill="#432d42" d="M145 60h38v16h-38zM154 79h4v5h-4zM170 79h4v5h-4z"/><rect x="145" y="97" width="38" height="18" fill="#4369bf"/>';
  const sign = '<rect x="3" y="10" width="214" height="120" rx="7" fill="#24314a"/><rect x="12" y="19" width="196" height="102" fill="#eef8ff"/><g class="sign"><path fill="none" stroke="#2354a6" stroke-width="4" d="M44 92Q85 7 84 50T64 83L111 47Q85 114 144 67T164 90"/></g>';
  return '<div class="prop ' + (kind === 3 ? 'give' : kind === 5 ? 'take' : '') + '"><svg viewBox="0 0 220 140">' + (kind === 3 ? id : kind === 4 ? sign : fan) + '</svg></div>';
}

function animate(ms, draw, end) {
  const start = performance.now(),
    id = epoch;
  function frame(now) {
    if (epoch !== id) return;
    const p = reduced() ? 1 : Math.min(1, Math.max(0, (now - start) / ms));
    draw(p);
    if (p >= 1) end();else requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function next() {
  if (busy) return;
  busy = true;
  const stage = sceneStep,
    from = camera[stage],
    to = camera[stage + 1],
    angle = yaw;
  document.querySelectorAll('[data-a="next"],.turn').forEach(b => b.disabled = true);
  const finish = () => {
    sceneStep++;
    worldScreen();
  };
  if (stage === 7) {
    beep([440, 620]);
    animate(360, p => {
      canvas.style.transform = 'scale(' + (1 + p * .4) + ')';
      canvas.style.opacity = 1 - p;
    }, () => {
      sceneStep = 7;
      booth();
    });
    return;
  }
  if (from !== to) {
    beep([185, 147]);
    animate(stage === 6 ? 1200 : 880, p => {
      const ease = p * p * (3 - 2 * p);
      yaw = angle * (1 - ease);
      render(from + (to - from) * ease);
    }, finish);
  } else {
    look(0);
    beep([494, 740]);
    $('.viewport').insertAdjacentHTML('beforeend', card(stage));
    animate(920, () => {}, finish);
  }
}
// Educational example. Party names and people are fictional.

/* ── 11  선거 7종의 명칭, 용지 색상, 선출 방식, 가상 후보 ── */
const single = '1인 선출 · 단순다수제',
  pr = '정당명부식 비례대표제';
const share = '정당 한 곳에 투표해요. 유효투표의 5% 이상을 얻은 정당에 득표 비율에 따라 의석을 배분하고, 각 정당의 명부 순서대로 당선돼요.';
const ballots = [
  ['시·도지사', '시·도지사 선거', '#ffffff', '광역자치단체를 이끌 특별시장·광역시장·도지사 등 한 명을 뽑아요.', single, '후보 한 명에게 기표합니다. 시·도 전체에서 가장 많은 표를 얻은 후보가 당선돼요.', ['강빛솔', '박새솔', '이한결']],
  ['교육감', '시·도교육감 선거', '#f0f6ff', '학교 교육과 교육청의 정책을 책임지는 교육감 한 명을 뽑아요.', single, '정당 추천이 없어 기호와 정당명이 표시되지 않아요. 가로로 놓인 후보 중 한 명에게 기표하며 최다 득표자가 당선돼요.', ['윤맑음', '오새봄', '정나루']],
  ['구·시·군의 장', '자치구·시·군의 장 선거', '#f8fafc', '우리 지역의 생활 행정을 맡는 구청장·시장·군수 중 해당 단체장 한 명을 뽑아요.', single, '후보 한 명에게 기표합니다. 해당 자치구·시·군에서 가장 많은 표를 얻은 후보가 당선돼요.', ['문다온', '배솔빛', '신여울']],
  ['지역구|시·도의원', '지역구 시·도의원 선거', '#e8eefb', '우리 선거구를 대표해 광역의회에서 조례를 만들고 시·도 예산을 심의할 의원을 뽑아요.', '소선거구제 · 단순다수제(일반형)', '이 예시에서는 한 선거구에서 한 명을 뽑고, 최다 득표자가 당선돼요. 일부 지역은 여러 명을 뽑는 중대선거구제를 시범 적용했어요.', ['구다솜', '유마루', '고가온']],
  ['지역구|구·시·군의원', '지역구 자치구·시·군의원 선거', '#ddeafc', '동네의 생활 문제와 예산을 다룰 기초의회 의원을 한 선거구에서 여러 명 뽑아요.', '중선거구제 · 단기비이양식', '이 예시는 2인 선거구예요. 득표수 상위 두 명이 당선되지만 유권자는 후보 한 명에게만 기표해요. 같은 정당의 가·나도 서로 다른 후보예요.', ['서해솔', '김온유', '최푸름', '홍다별']],
  ['비례대표|시·도의원', '비례대표 시·도의원 선거', '#f4faff', '시·도의회에서 활동할 비례대표 광역의원을 뽑아요.', pr, share],
  ['비례대표|구·시·군의원', '비례대표 자치구·시·군의원 선거', '#fbfaff', '자치구·시·군의회에서 활동할 비례대표 기초의원을 뽑아요.', pr, share]
].map(([short, title, color, who, method, how, people]) => ({
  short,
  title,
  color,
  who,
  method,
  how,
  people
}));
const parties = ['구름정당', '자갈정당', '도토리정당'];
const seal = '<svg class="seal" aria-label="기표 완료" viewBox="0 0 40 40" width="35" height="35" stroke="#d63439" stroke-width="3.5" fill="none"><circle cx="20" cy="20" r="16"/><path d="M4 20H36M30 7L20 20l10 13"/></svg>';
let marks = Array(7).fill(-1),
  active = 0,
  pick = -1;
// The seven papers stay in their original positions throughout the session.
const handTool = sprite(['       kkkkkk', '     kkrrrrrrkk', '    krlwwrrrrrdk', '    klwwrrrrrrdk', '    klwrrrrrrddk', '    klrrrrrrdddk', '    krrrrrrddddk', '     krrrdddddk', '      krdddddk', '       krrddk', '       krrddk', '       krrddk', '      klrrrddk', '   kkkrrrrrdddkkk', '  kllrrrrrrrrrdddk', ' krbbbbbbbbbbbbbbdk', ' krrrrrrrrrrrrrdddk', ' krrrdddddddddddddk', '  kkkkkkkkkkkkkkkk', '  kggggggggggggggk', '  kkkkkkkkkkkkkkkk'], {
  k: '#253045',
  r: '#e5353d',
  l: '#ff7163',
  w: '#ffe5b2',
  d: '#9a2035',
  b: '#fa685a',
  g: '#687083'
});


/* ── 12  책상 위 투표용지 배치와 확대 ── */
function miniBallot(b, i) {
  const done = marks[i] !== -1;
  const title = b.short.split('|');
  const choices = b.people || parties;
  const tilt = [-3, 1.6, -1.7, 1.7, -2.2, 2.1, -1.5][i];
  const miniature = choices.map((p, n) => {
    const code = i === 4 ? ['1-가', '1-나', '2', '3'][n] : n + 1;
    return '<span class="sampleRow">' + (i === 1 ? '' : '<span>' + code + '</span>') + '<span>' + p + '</span><i></i></span>';
  }).join('');
  return `<button class="slip ${done ? 'filed' : ''}" data-a="paper" data-i="${i}"
   style="--paperColor:${b.color};--angle:${tilt}deg;--delay:${i * 60}ms"
   aria-label="${b.title} · ${done ? '기표 완료, 설명 다시 보기' : '용지와 설명 보기'}" aria-haspopup="dialog">
   <span class="slipTop"><span>모의 투표</span><b>0${i + 1}</b></span>
   <span class="slipName">${title.length > 1 ? '<small>' + title[0] + '</small>' : ''}${title[title.length - 1]}</span>
   <span class="sampleGrid ${i === 1 ? 'crosswise' : ''}" aria-hidden="true">${miniature}</span>
   <span class="slipFoot" aria-hidden="true"><span>연습용</span><i></i></span>
   <span class="slipFlag">${icon('check', 16)} 기표 완료</span>
  </button>`;
}

function booth() {
  pick = -1;
  view('booth', `<section class="play voting">${header(4, '기표소')}
  <div class="boothWall">
   <div class="wallSign"><div class="signIcon">${boxIcon}</div>
    <div><h2>투표용지를 한 장 골라 보세요</h2>
    <p>용지를 누르면 누구를 어떻게 뽑는지 알 수 있어요.</p></div>
   </div>
  </div>
  <div class="wood">
   <div class="spread" aria-label="책상 위 투표용지 7장">
    ${ballots.map(miniBallot).join('')}
    <div class="toolSpot">
     <div class="stampToy" aria-hidden="true">${handTool}</div>
     <div id="count" role="status" aria-live="polite">기표 0 / 7장</div>
    </div>
   </div>
  </div>
  <dialog id="readPaper" aria-labelledby="paperName">
   <div class="detailHead"><button data-a="putDown">${icon('left', 18)} 책상으로</button><span id="which"></span></div>
   <div id="paperContent"></div>
  </dialog>
 </section>`);
  const dlg = $('#readPaper');
  dlg.oncancel = e => {
    e.preventDefault();
    if (!busy) putDown();
  };
  dlg.onclick = e => {
    if (e.target !== dlg || busy) return;
    const rect = dlg.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientY < rect.top || e.clientX > rect.right || e.clientY > rect.bottom) putDown();
  };
  updateTable();
}

function updateTable() {
  const count = marks.filter(x => x !== -1).length;
  $('#count').textContent = '기표 ' + count + ' / 7장';
  document.querySelectorAll('.slip').forEach((node, i) => {
    if (marks[i] === -1) return;
    node.classList.add('filed');
    node.setAttribute('aria-label', ballots[i].title + ' · 기표 완료, 설명 다시 보기');
  });
}

function openPaper(i) {
  active = i;
  pick = -1;
  const dlg = $('#readPaper');
  const r = document.querySelector('.slip[data-i="' + i + '"]').getBoundingClientRect();
  dlg.style.setProperty('--fromX', Math.round(r.left + r.width / 2 - innerWidth / 2) + 'px');
  dlg.style.setProperty('--fromY', Math.round(r.top + r.height / 2 - innerHeight / 2) + 'px');
  $('#which').textContent = '투표용지 0' + (i + 1) + ' / 07';
  paper();
  dlg.showModal();
  dlg.scrollTop = 0;
}

function putDown() {
  const dlg = $('#readPaper');
  if (!dlg || !dlg.open || busy) return;
  dlg.close();
  pick = -1;
  $('#paperContent').textContent = '';
  const el = document.querySelector('.slip[data-i="' + active + '"]');
  el.focus({
    preventScroll: true
  });
}


/* ── 13  선거 설명과 후보자·정당 선택 ── */
function paper() {
  const b = ballots[active],
    done = marks[active] !== -1,
    edu = active === 1,
    pro = active >= 5;
  const count = marks.filter(v => v !== -1).length;
  const rows = (b.people || parties).map((p, i) => {
    const n = active === 4 ? ['1-가', '1-나', '2', '3'][i] : i + 1,
      party = parties[active === 4 ? [0, 0, 1, 2][i] : i];
    return `<button class="row ${pick === i ? 'picked' : ''}" data-a="row" data-i="${i}" aria-pressed="${i === (done ? marks[active] : pick)}" ${done ? 'disabled' : ''}>
  ${edu ? '' : '<b>' + n + '</b>'}${pro || edu ? '' : '<span>' + party + '</span>'}<strong>${p}</strong><i>${marks[active] === i ? seal : pick === i ? icon('check', 23) : ''}</i></button>`;
  }).join('');
  $('#paperContent').innerHTML = `<div class="sheet${active === 4 ? ' localDistrict' : ''}" style="background:${b.color}"><p>연습용 · 가상 ${pro ? '정당' : '후보'}</p><h3 id="paperName">${active === 4 ? b.title.replace('지역구 ', '<span>지역구 </span>') : b.title}</h3>
 <div class="rows ${edu ? 'horizontal' : pro ? 'pro' : ''}">${rows}</div></div>
 <div class="explain"><div><h3>누구를 뽑나요?</h3><p>${b.who}</p></div>
 <div><h3>어떻게 뽑나요?</h3><p><strong>${b.method}</strong><br>${b.how}</p></div></div>
 <div class="stampArea"><span role="status">${done ? '기표를 마친 용지예요.' : pick === -1 ? (pro ? '정당 한 곳' : '후보 한 명') + '을 선택하세요.' : '선택한 칸에 도장을 찍으세요.'}</span>
 ${done ? '<button class="btn primary" data-a="putDown">책상으로 ' + icon('right', 17) + '</button>' : '<button class="btn primary gold" data-a="stamp" ' + (pick < 0 ? 'disabled' : '') + '>' + icon('stamp', 23) + (count === 6 ? '마지막 도장 찍기' : '도장 찍기') + '</button>'}</div>`;
}


/* ── 14  기표 처리와 완료 화면 ── */
function stamp() {
  if (pick < 0 || marks[active] !== -1 || busy) return;
  busy = true;
  marks[active] = pick;
  beep([135, 90]);
  $('.picked i').innerHTML = seal;
  $('.picked i').classList.add('stamped');
  $('.stampArea span').textContent = '기표했어요!';
  $('[data-a="stamp"]').disabled = true;
  document.querySelectorAll('.row').forEach(row => row.disabled = true);
  animate(780, () => {}, () => {
    busy = false;
    putDown();
    if (marks.every(v => v !== -1)) {
      finishGame();
      return;
    }
    updateTable();
  });
}

function finishGame() {
  marks.fill(-1);
  pick = -1;
  online = false;
  view('end', `<section class="home ending"><canvas id="town"></canvas>${header()}<div class="panel finish">${boxIcon}
 <div class="stars">✦ ★ ✦</div><h2>일곱 장, 기표 완료!</h2>
 <p>전국동시지방선거의 일곱 가지 선택을 모두 연습했어요.</p>
 <p><b>실제 투표에서는</b><br>기표 내용이 보이지 않게 용지를 접고, 관내 사전투표라면 투표함에 직접 넣어 주세요.</p>
 <button class="btn primary" data-a="home">${icon('reset')} 다시 시작하기</button></div></section>`);
  const size = () => paintTown($('#town'));
  size();
  window.addEventListener('resize', size);
  release = () => window.removeEventListener('resize', size);
  beep([523, 659, 784, 1047, 784, 1047]);
}

function back() {
  if (screen === 'map') {
    online = false;
    home();
  } else if (screen === 'world') {
    if (sceneStep === 0) mapScreen();else {
      sceneStep--;
      worldScreen();
    }
  } else if (screen === 'booth') {
    if (marks.some(x => x !== -1)) dialog('기표소에서 나갈까요?', '<p>지금까지 기표한 내용은 지워집니다.</p><button class="btn primary" data-a="close">계속 기표하기</button><button class="btn" data-a="leave">기표소 나가기</button>');else {
      pick = -1;
      worldScreen();
    }
  }
}


/* ── 15  클릭, 터치, 키보드 입력 ── */
function handle(key, i) {
  if (busy && !['audio', 'close'].includes(key)) return;
  if (!['stamp', 'audio', 'next', 'station'].includes(key)) beep([600]);
  switch (key) {
    case 'close':
      popup.close();
      break;
    case 'audio':
      music = !music;
      beep();
      const a = $('[data-a="audio"]');
      a.innerHTML = icon(music ? 'sound' : 'mute');
      a.title = music ? '효과음 끄기' : '효과음 켜기';
      a.setAttribute('aria-label', a.title);
      break;
    case 'help':
      help();
      break;
    case 'location':
      choose();
      break;
    case 'gps':
      locate();
      break;
    case 'selectPlace':
      applyPlace(presets[$('#preset').value]);
      break;
    case 'coords':
      applyPlace(['직접 설정한 위치', Number($('#lat').value), Number($('#lon').value)]);
      break;
    case 'home':
      place = presets[0];
      home();
      break;
    case 'back':
      back();
      break;
    case 'go':
      mapScreen();
      break;
    case 'online':
      if (online) {
        online = false;
        mapScreen();
      } else dialog('실제 거리 지도 사용', '<p>OpenStreetMap에서 화면에 보이는 구역의 지도를 불러옵니다. 지도 제공자에게 해당 구역과 IP 주소가 전달될 수 있어요.</p><p class="small">통신이 실패하면 모의 배경 지도를 유지합니다. 투표소 목록은 동일합니다.</p><button class="btn primary" data-a="allow">거리 지도 불러오기</button><button class="btn" data-a="close">픽셀 지도 유지</button>');
      break;
    case 'allow':
      popup.close();
      online = true;
      mapScreen();
      break;
    case 'station':
      enter(i);
      break;
    case 'left':
    case 'right':
      look(yaw + (key === 'left' ? -.18 : .18));
      break;
    case 'next':
      next();
      break;
    case 'leave':
      popup.close();
      marks.fill(-1);
      active = 0;
      pick = -1;
      worldScreen();
      break;
    case 'paper':
      openPaper(i);
      break;
    case 'row':
      pick = i;
      paper();
      $('.picked').focus({
        preventScroll: true
      });
      break;
    case 'putDown':
      putDown();
      break;
    case 'stamp':
      stamp();
      break;
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-a]');
  if (b && !b.disabled) handle(b.dataset.a, Number(b.dataset.i));
});
document.addEventListener('keydown', e => {
  if (popup.open || busy || screen !== 'world') return;
  const a = {
    ArrowLeft: 'left',
    ArrowRight: 'right',
    ArrowUp: 'next',
    ArrowDown: 'back'
  }[e.key];
  if (a) {
    e.preventDefault();
    if (!e.repeat || a === 'left' || a === 'right') handle(a);
  }
});

// 16  첫 화면을 표시해 게임을 시작합니다.
home();
