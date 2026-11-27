
// HTML 데이터 출력
const display = (id, value, unit = '') => {
    const element = document.getElementById(id);

    if (element) {
        element.textContent =
            value == null ? '데이터 없음' : value + unit;
    }
};


// 캐릭터 종류
const characters = {

    boy: {
        name: '소년',
        hair: '#45382f',
        shirt: '#a5d5b3',
        coat: '#8daecb',
        scarf: '#eac06b'
    },

    girl: {
        name: '소녀',
        hair: '#795044',
        shirt: '#f5b8cd',
        coat: '#e7a6c1',
        scarf: '#c45776'
    },

    grandpa: {
        name: '할배',
        hair: '#e1e3e8',
        shirt: '#92abc8',
        coat: '#8699b0',
        scarf: '#678db5'
    },

    grandma: {
        name: '할매',
        hair: '#d3d5db',
        shirt: '#c7afdf',
        coat: '#b39acb',
        scarf: '#bb6d89'
    }

};


// 저장된 캐릭터 불러오기
let selectedCharacter = 'boy';

try {

    const saved = localStorage.getItem('weatherCharacter');

    if (Object.keys(characters).includes(saved)) {
        selectedCharacter = saved;
    }

} catch (error) {
    console.warn('캐릭터 저장소를 사용할 수 없습니다.');
}

let currentWeather = null;
let requestId = 0;


// 캐릭터 그리기
const createCharacter = (
    type,
    cold = false,
    rainy = false,
    hot = false,
    preview = false
) => {

    const character = characters[type];

    const elder =
        type === 'grandpa' || type === 'grandma';

    const young = !elder;

    const coat = cold
        ? character.coat
        : character.shirt;

    const motion = preview
        ? ''
        : 'character-motion';

    return `

    <svg viewBox="0 0 160 165"
        xmlns="http://www.w3.org/2000/svg">

        <g class="${motion}">

            <!-- 다리 -->

            <path
                d="M69 119 L66 143"
                stroke="#45546c"
                stroke-width="11"
                stroke-linecap="round"
                class="${preview ? '' : 'character-limb'}"
            />

            <path
                d="M91 119 L94 143"
                stroke="#45546c"
                stroke-width="11"
                stroke-linecap="round"
                class="${preview ? '' : 'character-limb reverse'}"
            />

            <!-- 신발 -->

            <ellipse
                cx="65" cy="145"
                rx="9" ry="5"
                fill="#57483e"
            />

            <ellipse
                cx="95" cy="145"
                rx="9" ry="5"
                fill="#57483e"
            />

            <!-- 몸통 및 두꺼운 패딩 -->

            <rect
                x="${cold && young ? 49 : 55}"
                y="87"
                width="${cold && young ? 62 : 50}"
                height="40"
                rx="14"
                fill="${coat}"
            />

            <!-- 왼팔 -->

            <path
                d="M57 94 L45 112"
                stroke="${coat}"
                stroke-width="${cold && young ? 17 : 11}"
                stroke-linecap="round"
            />

            <!-- 오른팔 -->

            <path
                d="M103 94 L115 112"
                stroke="${coat}"
                stroke-width="${cold && young ? 17 : 11}"
                stroke-linecap="round"
            />

            <!-- 패딩 줄무늬 -->

            ${cold && young ? `

                <path
                    d="M52 103 H108 M52 114 H108 M80 95 V125"
                    stroke="#ffffff"
                    stroke-width="2"
                    opacity="0.45"
                    fill="none"
                />

            ` : ''}


            <!-- 소녀 양갈래 머리 -->

            ${type === 'girl' ? `

                <circle cx="46" cy="61" r="12"
                    fill="${character.hair}"/>

                <circle cx="114" cy="61" r="12"
                    fill="${character.hair}"/>

            ` : ''}


            <!-- 할매 올림머리 -->

            ${type === 'grandma' ? `

                <circle cx="80" cy="29" r="15"
                    fill="${character.hair}"/>

            ` : ''}


            <!-- 머리 -->

            <circle
                cx="80" cy="62" r="30"
                fill="${character.hair}"
            />

            <!-- 얼굴 -->

            <circle
                cx="80" cy="66" r="25"
                fill="#ffe0c5"
            />

            <!-- 앞머리 -->

            ${type !== 'grandpa' ? `

                <path
                    d="M54 58 Q50 32 80 32
                        Q110 32 106 58
                        Q80 43 54 58"
                    fill="${character.hair}"
                />

            ` : `

                <path
                    d="M55 66 Q46 40 63 38 L62 65
                       M105 66 Q114 40 97 38 L98 65"
                    fill="${character.hair}"
                />

                <path
                    d="M70 48 Q80 45 90 48"
                    fill="none"
                    stroke="#c6a28e"
                    stroke-width="1.3"
                />

            `}


            <!-- 눈 -->

            ${cold ? `

                <path
                    d="M66 64 Q70 60 74 64
                       M86 64 Q90 60 94 64"
                    fill="none"
                    stroke="#483830"
                    stroke-width="2.5"
                    stroke-linecap="round"
                />

            ` : `

                <circle cx="70" cy="65" r="2.5"
                    fill="#483830"/>

                <circle cx="90" cy="65" r="2.5"
                    fill="#483830"/>

            `}


            <!-- 볼 -->

            <ellipse
                cx="63" cy="73"
                rx="5" ry="3"
                fill="${cold ? '#ed8e94' : '#efa4a0'}"
            />

            <ellipse
                cx="97" cy="73"
                rx="5" ry="3"
                fill="${cold ? '#ed8e94' : '#efa4a0'}"
            />


            <!-- 할배, 할매 안경 -->

            ${elder ? `

                <g stroke="#655b58"
                    stroke-width="1.8"
                    fill="none">

                    <circle cx="70" cy="65" r="9"/>
                    <circle cx="90" cy="65" r="9"/>
                    <path d="M79 65 H81"/>

                </g>

            ` : ''}


            <!-- 코 -->

            <circle
                cx="80" cy="72" r="3.5"
                fill="${cold ? '#e99591' : '#f2bfaa'}"
            />


            <!-- 소년, 소녀 콧물 -->

            ${cold && young ? `

                <path
                    class="runny-nose"
                    d="M82 74
                       Q88 83 84 88
                       Q78 90 80 83 Z"
                    fill="#a3d6ec"
                />

            ` : ''}


            <!-- 할배 콧수염 -->

            ${type === 'grandpa' ? `

                <path
                    d="M65 80 Q80 66 95 80
                       Q80 88 65 80"
                    fill="#eeeeee"
                />

            ` : ''}


            <!-- 입 -->

            ${cold ? `

                <path
                    d="M74 83 L77 80 L80 83 L83 80 L86 83"
                    fill="none"
                    stroke="#ad6c69"
                    stroke-width="1.7"
                />

            ` : `

                <path
                    d="M74 82 Q80 88 86 82"
                    fill="none"
                    stroke="#b87868"
                    stroke-width="1.7"
                />

            `}


            <!-- 추운 날 목도리 -->

            ${cold ? `

                <rect
                    x="53" y="87"
                    width="54" height="12"
                    rx="5"
                    fill="${character.scarf}"
                />

                <rect
                    x="95" y="95"
                    width="12" height="26"
                    rx="3"
                    fill="${character.scarf}"
                />

                <path
                    d="M97 115 H105 M97 110 H105"
                    stroke="white"
                    stroke-width="1.5"
                    opacity="0.6"
                />

                <ellipse
                    class="breath"
                    cx="111" cy="80"
                    rx="8" ry="5"
                    fill="white"
                />

            ` : ''}


            <!-- 할배, 할매 지팡이 -->

            ${elder ? `

                <path
                    d="M120 108
                       Q111 99 108 108
                       Q108 114 117 114
                       L117 151"
                    stroke="#805d40"
                    stroke-width="5"
                    fill="none"
                    stroke-linecap="round"
                />

            ` : ''}


            <!-- 비 오는 날 우산 -->

            ${rainy ? `

                <path
                    d="M43 24 V111
                       Q43 119 49 115"
                    stroke="#65545f"
                    stroke-width="3"
                    fill="none"
                    stroke-linecap="round"
                />

                <path
                    d="M3 32
                       A40 32 0 0 1 83 32
                       Q73 23 63 32
                       Q53 23 43 32
                       Q33 23 23 32
                       Q13 23 3 32"
                    fill="#f6ce59"
                    stroke="#d5a94b"
                    stroke-width="1.5"
                />

            ` : ''}


            <!-- 더운 날 땀 -->

            ${hot ? `

                <path
                    class="sweat"
                    d="M108 48
                       Q117 58 112 64
                       Q104 63 108 48"
                    fill="#a9e6ff"
                />

            ` : ''}

        </g>

    </svg>

    `;

};


// 캐릭터 선택 화면
const renderCharacterButtons = () => {

    document.querySelectorAll('.character-btn')
        .forEach((button) => {

            const type = button.dataset.character;

            button.querySelector('.avatar').innerHTML =
                createCharacter(
                    type,
                    false,
                    false,
                    false,
                    true
                );

            button.classList.toggle(
                'active',
                type === selectedCharacter
            );

            button.setAttribute(
                'aria-pressed',
                String(type === selectedCharacter)
            );

        });

};


// 비 오는 날 확인
const isRainy = (code) => {

    return [
        51, 53, 55, 56, 57,
        61, 63, 65, 66, 67,
        80, 81, 82, 95, 96, 99
    ].includes(code);

};


// 캐릭터 화면 출력
const renderCharacter = () => {

    const scene =
        document.getElementById('characterScene');

    const main =
        document.getElementById('mainWeather');

    const elder =
        selectedCharacter === 'grandpa' ||
        selectedCharacter === 'grandma';

    const temperature = currentWeather?.temperature;

    // 5도 미만이면 추운 날
    const cold =
        Number.isFinite(temperature) &&
        temperature < 5;

    // 30도 이상이면 더운 날
    const hot =
        Number.isFinite(temperature) &&
        temperature >= 30;

    const rainy =
        isRainy(currentWeather?.weatherCode);

    main.classList.remove(
        'cold', 'young', 'elder', 'hot'
    );

    main.classList.add(
        elder ? 'elder' : 'young'
    );

    if (cold) main.classList.add('cold');
    if (hot) main.classList.add('hot');

    scene.innerHTML = createCharacter(
        selectedCharacter,
        cold,
        rainy,
        hot
    );


    // 캐릭터 대사

    let message = '';

    if (!currentWeather) {

        message = '날씨 확인 중!';

    } else if (cold) {

        if (elder) {

            message = '아이고 추워라... 후덜덜';

        } else {

            message = '오들오들... 훌쩍!';

        }

    } else if (hot) {

        message = elder
            ? '아이고 더워라...'
            : '너무 더워!';

    } else if (rainy) {

        message = '우산 챙기세요!';

    } else if (currentWeather.isDay === 0) {

        message = '꾸벅꾸벅... Zzz';

    } else {

        message = '산책하기 좋은 날!';

    }

    display('characterMessage', message);

};


// 캐릭터 선택 기능
document.querySelectorAll('.character-btn')
    .forEach((button) => {

        button.addEventListener('click', () => {

            selectedCharacter =
                button.dataset.character;

            // 선택한 캐릭터 저장
            try {

                localStorage.setItem(
                    'weatherCharacter',
                    selectedCharacter
                );

            } catch (error) {
                console.warn('캐릭터 저장 실패');
            }

            renderCharacterButtons();
            renderCharacter();

        });

    });


// 날씨 애니메이션
const setAnimation = (code, isDay) => {

    const animation =
        document.getElementById('weatherAnimation');

    const background =
        document.getElementById('mainWeather');

    animation.innerHTML = '';

    background.classList.remove(
        'sunny',
        'cloudy',
        'rainy',
        'snowy',
        'night'
    );


    // 맑음

    if (code === 0) {

        if (isDay === 1) {

            background.classList.add('sunny');

            animation.innerHTML =
                '<div class="sun">☀️</div>';

            display('weatherDescription', '맑음');

        } else {

            background.classList.add('night');

            animation.innerHTML =
                '<div class="moon">🌙</div>';

            display(
                'weatherDescription',
                '맑은 밤'
            );

        }

    }


    // 구름 및 안개

    else if ([1, 2, 3, 45, 48].includes(code)) {

        background.classList.add(
            isDay === 0 ? 'night' : 'cloudy'
        );

        animation.innerHTML =
            '<div class="cloud">☁️</div>';

        display(
            'weatherDescription',
            [45, 48].includes(code)
                ? '안개'
                : '구름'
        );

    }


    // 눈 오는 날

    else if (
        [71, 73, 75, 77, 85, 86].includes(code)
    ) {

        background.classList.add('snowy');

        animation.innerHTML =
            '<div class="cloud">☁️</div>';

        display('weatherDescription', '눈');

        for (let i = 0; i < 25; i++) {

            const snow =
                document.createElement('span');

            snow.className = 'snowflake';

            snow.textContent = '❄';

            snow.style.left =
                Math.random() * 100 + '%';

            snow.style.animationDelay =
                -Math.random() * 4 + 's';

            animation.appendChild(snow);

        }

    }


    // 비 오는 날

    else if (isRainy(code)) {

        background.classList.add('rainy');

        const thunder =
            [95, 96, 99].includes(code);

        animation.innerHTML = thunder
            ? '<div class="cloud">⛈️</div>'
            : '<div class="cloud">🌧️</div>';

        display(
            'weatherDescription',
            thunder ? '천둥 번개' : '비'
        );

        for (let i = 0; i < 30; i++) {

            const rain =
                document.createElement('span');

            rain.className = 'raindrop';

            rain.style.left =
                Math.random() * 110 + '%';

            rain.style.animationDelay =
                -Math.random() * 1.2 + 's';

            animation.appendChild(rain);

        }

    } else {

        display(
            'weatherDescription',
            '날씨 정보 없음'
        );

    }

};


// 날씨 API 요청
const getWeather = async (lat, lng, city, id) => {

    display(
        'status',
        '날씨 정보를 불러오는 중입니다.'
    );

    // 현재 날씨 요청 변수

    const params = [
        'temperature_2m',
        'relative_humidity_2m',
        'precipitation',
        'surface_pressure',
        'snow_depth',
        'visibility',
        'uv_index',
        'weather_code',
        'is_day'
    ].join(',');

    // 오늘 최고 및 최저 기온

    const dailyParams = [
        'temperature_2m_max',
        'temperature_2m_min'
    ].join(',');

    try {

        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=${params}&daily=${dailyParams}&timezone=auto&forecast_days=1`
        );

        if (!response.ok) {

            throw new Error(
                '날씨 API 요청 실패: ' + response.status
            );

        }

        const jsonData = await response.json();

        const data = jsonData.current;
        const daily = jsonData.daily;

        // 파도 높이 요청

        let waveHeight = null;

        try {

            const marineResponse = await fetch(
                `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lng}&current=wave_height&timezone=auto`
            );

            if (marineResponse.ok) {

                const marineData =
                    await marineResponse.json();

                waveHeight =
                    marineData.current?.wave_height ?? null;

            }

        } catch (error) {

            console.warn('파도 데이터 요청 실패');

        }


        // 이전 검색 결과 무시

        if (id !== requestId) return;


        // 날씨 데이터 정리

        currentWeather = {

            temperature: data.temperature_2m,

            maxTemp: daily?.temperature_2m_max?.[0],

            minTemp: daily?.temperature_2m_min?.[0],

            humidity: data.relative_humidity_2m,

            precipitation: data.precipitation,

            pressure: data.surface_pressure,

            snowDepth: data.snow_depth,

            visibility: data.visibility,

            uvIndex: data.uv_index,

            waveHeight: waveHeight,

            weatherCode: data.weather_code,

            isDay: data.is_day

        };


        // 콘솔 출력

        console.log('날씨 데이터 요청 성공');

        console.table(currentWeather);


        // HTML 화면 출력

        display('cityName', city);

        display(
            'temperature',
            currentWeather.temperature,
            '°C'
        );

        display(
            'maxTemp',
            currentWeather.maxTemp,
            '°'
        );

        display(
            'minTemp',
            currentWeather.minTemp,
            '°'
        );

        display(
            'humidity',
            currentWeather.humidity,
            '%'
        );

        display(
            'precipitation',
            currentWeather.precipitation,
            ' mm'
        );

        display(
            'pressure',
            currentWeather.pressure,
            ' hPa'
        );

        display(
            'snowDepth',
            currentWeather.snowDepth,
            ' m'
        );

        display(
            'visibility',
            currentWeather.visibility == null
                ? null
                : (
                    currentWeather.visibility / 1000
                ).toFixed(1),
            ' km'
        );

        display(
            'uvIndex',
            currentWeather.uvIndex
        );

        display(
            'waveHeight',
            currentWeather.waveHeight,
            ' m'
        );


        // 날씨 애니메이션 실행

        setAnimation(
            currentWeather.weatherCode,
            currentWeather.isDay
        );


        // 캐릭터 애니메이션 실행

        renderCharacter();


        // 업데이트 완료

        display(
            'status',
            '날씨 정보 업데이트 완료 · ' +
            (data.time?.replace('T', ' ') ?? '')
        );


    } catch (error) {

        if (id !== requestId) return;

        console.error(error);

        display(
            'status',
            '날씨 정보를 불러오지 못했습니다.'
        );

    }

};


// 지역 검색
const searchCity = async () => {

    const city =
        document.getElementById('cityInput')
            .value.trim();

    if (city.length < 2) {

        display(
            'status',
            '지역 이름을 두 글자 이상 입력해 주세요.'
        );

        return;

    }

    const id = ++requestId;

    display('status', '지역 검색 중입니다.');

    try {

        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ko&format=json`
        );

        if (!response.ok) {
            throw new Error('지역 검색 실패');
        }

        const data = await response.json();

        if (id !== requestId) return;

        if (!data.results?.length) {

            display(
                'status',
                '검색 결과가 없습니다.'
            );

            return;

        }

        const location = data.results[0];

        const name = [
            location.name,
            location.country
        ].filter(Boolean).join(', ');

        getWeather(
            location.latitude,
            location.longitude,
            name,
            id
        );

    } catch (error) {

        if (id !== requestId) return;

        console.error(error);

        display(
            'status',
            '지역 검색에 실패했습니다.'
        );

    }

};


// 현재 위치 확인
const currentLocation = () => {

    const id = ++requestId;

    display(
        'status',
        '현재 위치 확인 중입니다.'
    );

    if (!navigator.geolocation) {

        display(
            'status',
            '위치 확인을 지원하지 않습니다.'
        );

        return;

    }

    navigator.geolocation.getCurrentPosition(

        (pos) => {

            if (id !== requestId) return;

            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;

            getWeather(
                lat,
                lng,
                '현재 위치',
                id
            );

        },

        (error) => {

            if (id !== requestId) return;

            console.error(error);

            display(
                'status',
                '위치 권한을 허용하거나 지역을 검색해 주세요.'
            );

        },

        {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 15000
        }

    );

};


// 검색 버튼 및 엔터키
document.getElementById('searchForm')
    .addEventListener('submit', (event) => {

        event.preventDefault();

        searchCity();

    });


// 내 위치 버튼
document.getElementById('locationBtn')
    .addEventListener('click', currentLocation);


// 앱 실행
renderCharacterButtons();
renderCharacter();
currentLocation();
