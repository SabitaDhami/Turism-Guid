let currentLang = "ne"; // सुरुमा नेपाली भाषा

// १. नेभिगेसन र UI टेक्स्ट (नेपाली र English)
const uiText = {
    ne: {
        logo: "नेपाल पर्यटन गाइड",
        navHome: "गृहपृष्ठ", navPopular: "प्रसिद्ध स्थल", navDistrict: "जिल्लाअनुसार ठाउँ",
        navHotels: "होटल र होमस्टे", navGuide: "यात्रा गाइड", navMap: "नक्सा",
        navGallery: "ग्यालरी", navContact: "सम्पर्क", langBtn: "English",
        heroTitle: "प्रकृति र संस्कृतिको अनुपम संगम — नेपाल र सुदूरपश्चिम",
        heroDesc: "सगरमाथा र पोखरादेखि सुदूरपश्चिमका लुकेका रत्नहरू खप्तड, शुक्लाफाँटा, अपि हिमाल, बडिमालिका, रामारोशन र गर्भा दरबारसम्मको सम्पूर्ण यात्रा जानकारी।",
        heroBtn: "गन्तव्यहरू अन्वेषण गर्नुहोस्",
        secPopular: "प्रसिद्ध पर्यटकीय स्थलहरू (Popular Places)",
        subPopular: "नेपालका विश्वप्रसिद्ध गन्तव्यहरू सँगै सुदूरपश्चिमका प्रमुख आकर्षणहरू",
        secDistrict: "जिल्लाअनुसार घुम्ने ठाउँ (District-wise Places)",
        subDistrict: "जिल्ला छान्नुहोस् र त्यहाँका प्रमुख पर्यटकीय स्थल र धनगढीबाट जाने बाटो हेर्नुहोस्",
        lblDistrict: "जिल्ला छान्नुहोस्:", allDistricts: "सबै जिल्ला (All Districts)",
        secHotels: "स्थानीय होटल, लज तथा होमस्टे (पहाड र तराई)",
        subHotels: "खप्तड, अपि, बझाङ, बाजुरा, चुरे र तराईका गन्तव्य नजिकै बास बस्ने र स्थानीय खाना पाइने स्थानहरू",
        secGuide: "यात्रा गाइड तथा स्मार्ट बजेट क्याल्कुलेटर",
        tipsTitle: "यात्रा गर्नुअघि ध्यान दिनुपर्ने मुख्य कुराहरू:",
        tips: [
            "<strong>उपयुक्त मौसम:</strong> असोज–मंसिर र चैत–जेठ पहाडी तथा हिमाली ट्रेकिङका लागि सबैभन्दा उत्तम समय हो।",
            "<strong>आवश्यक सामग्री:</strong> ट्रेकिङ जुत्ता, न्यानो ज्याकेट, रेनकोट, प्राथमिक उपचार औषधि र पावरबैंक साथमा राख्नुहोस्।",
            "<strong>स्थानीय गाइड:</strong> अपि, साइपाल, बडिमालिका र रामारोशन जाँदा स्थानीय गाइडको सहयोग लिनु सुरक्षित हुन्छ।"
        ],
        calcTitle: "यात्रा खर्च अनुमान (Budget Calculator)",
        lblCalcPlace: "गन्तव्य छान्नुहोस्:", lblCalcDays: "कति दिन? (Days):",
        lblCalcPeople: "कति जना? (People):", btnCalc: "खर्च हिसाब गर्नुहोस्",
        secMap: "सुदूरपश्चिम तथा नेपाल पर्यटन नक्सा (Map)",
        subMap: "धनगढी, खप्तड, शुक्लाफाँटा र सुदूरपश्चिम क्षेत्रको भौगोलिक अवस्थिति",
        secGallery: "फोटो ग्यालरी (Photo Gallery)", subGallery: "सुदूरपश्चिम र नेपालका मनमोहक दृश्यहरू",
        secContact: "सम्पर्क विवरण (Contact Us)",
        contactInfo: `<h3>पर्यटन सूचना केन्द्र (धनगढी)</h3>
            <p style="margin-top:10px;"><strong>ठेगाना:</strong> धनगढी, कैलाली, सुदूरपश्चिम प्रदेश</p>
            <p><strong>फोन / व्हाट्सएप:</strong> +977-9848400000</p>
            <p><strong>इमेल:</strong> info@nepaltourismguide.com.np</p>
            <p><strong>सेवा समय:</strong> बिहान ७:०० – बेलुका ७:०० बजेसम्म</p>`,
        formTitle: "सन्देश पठाउनुहोस्", lblName: "पूरा नाम:", lblPhone: "इमेल वा फोन:",
        lblMsg: "सन्देश / जिज्ञासा:", btnSend: "सन्देश पठाउनुहोस्",
        routeLabel: "बाटो:", footer: "© २०२६ नेपाल तथा सुदूरपश्चिम पर्यटन गाइड | HTML, CSS & JavaScript प्रोजेक्ट"
    },
    en: {
        logo: "Nepal Tourism Guide",
        navHome: "Home", navPopular: "Popular Places", navDistrict: "District-wise",
        navHotels: "Hotels & Homestays", navGuide: "Travel Guide", navMap: "Map",
        navGallery: "Gallery", navContact: "Contact", langBtn: "नेपाली",
        heroTitle: "Where Nature Meets Culture — Nepal & Sudurpashchim",
        heroDesc: "Complete travel guide from Everest and Pokhara to Sudurpashchim's hidden gems: Khaptad, Shuklaphanta, Api Himal, Badimalika, Ramaroshan, and Garva Durbar.",
        heroBtn: "Explore Destinations",
        secPopular: "Popular Tourist Destinations",
        subPopular: "World-famous landmarks of Nepal alongside major attractions of Sudurpashchim",
        secDistrict: "District-wise Places",
        subDistrict: "Select a district to view key destinations and travel routes from Dhangadhi",
        lblDistrict: "Select District:", allDistricts: "All Districts",
        secHotels: "Local Hotels, Lodges & Homestays (Hills, Himalayas & Terai)",
        subHotels: "Authentic local stays and food options near Khaptad, Api, Bajhang, Bajura, Chure, and Terai",
        secGuide: "Travel Guide & Smart Budget Calculator",
        tipsTitle: "Essential Travel Tips Before You Go:",
        tips: [
            "<strong>Best Season:</strong> Autumn (Sept–Nov) and Spring (March–May) are ideal for hill and Himalayan treks.",
            "<strong>Packing Essentials:</strong> Carry sturdy trekking boots, warm jackets, rain gear, first-aid kit, and a power bank.",
            "<strong>Local Guides:</strong> Hiring a local guide is recommended for Api, Saipal, Badimalika, and Ramaroshan."
        ],
        calcTitle: "Trip Budget Estimator",
        lblCalcPlace: "Select Destination:", lblCalcDays: "Number of Days:",
        lblCalcPeople: "Number of People:", btnCalc: "Calculate Budget",
        secMap: "Sudurpashchim & Nepal Tourist Map",
        subMap: "Geographical overview of Dhangadhi, Khaptad, Shuklaphanta, and Sudurpashchim region",
        secGallery: "Photo Gallery", subGallery: "Scenic landscapes of Sudurpashchim and Nepal",
        secContact: "Contact Us",
        contactInfo: `<h3>Tourism Information Center (Dhangadhi)</h3>
            <p style="margin-top:10px;"><strong>Address:</strong> Dhangadhi, Kailali, Sudurpashchim Province</p>
            <p><strong>Phone / WhatsApp:</strong> +977-9848400000</p>
            <p><strong>Email:</strong> info@nepaltourismguide.com.np</p>
            <p><strong>Service Hours:</strong> 7:00 AM – 7:00 PM</p>`,
        formTitle: "Send a Message", lblName: "Full Name:", lblPhone: "Email or Phone:",
        lblMsg: "Message / Inquiry:", btnSend: "Send Message",
        routeLabel: "Route:", footer: "© 2026 Nepal & Sudurpashchim Tourism Guide | HTML, CSS & JavaScript Project"
    }
};

// २. गन्तव्यहरूको डेटा (तिम्रो images फोल्डरको सही फाइल नाम सहित)
const places = [
    {
        id: "khaptad", popular: true, dailyCost: 2200,
        image: "images/khaptad.jpg",
        ne: { name: "खप्तड राष्ट्रिय निकुञ्ज", district: "डोटी", region: "सुदूरपश्चिम", desc: "हरियाली पाटन, त्रिवेणी धाम, खप्तड दह र सहस्रलिङ्गका लागि प्रसिद्ध भू-स्वर्ग।", route: "धनगढी → डडेल्धुरा → सिलगढी (डोटी) → झिग्राना हुँदै पैदल यात्रा।" },
        en: { name: "Khaptad National Park", district: "Doti", region: "Sudurpashchim", desc: "Heaven on earth famous for rolling green meadows (Patans), Triveni Dham, and Khaptad Lake.", route: "Dhangadhi → Dadeldhura → Silgadhi (Doti) → Jhigrana trek." }
    },
    {
        id: "shuklaphanta", popular: true, dailyCost: 1800,
        image: "images/suklafata.jpg",
        ne: { name: "शुक्लाफाँटा राष्ट्रिय निकुञ्ज", district: "कञ्चनपुर", region: "सुदूरपश्चिम", desc: "विश्वकै सबैभन्दा ठुलो बाह्रसिंगाको झुण्ड र विशाल घाँसे मैदान भएको निकुञ्ज।", route: "धनगढी → अत्तरिया → महेन्द्रनगर (करिब १.५ घण्टा गाडी यात्रा)।" },
        en: { name: "Shuklaphanta National Park", district: "Kanchanpur", region: "Sudurpashchim", desc: "Home to the world's largest herd of swamp deer (Barasingha) and vast grasslands.", route: "Dhangadhi → Attariya → Mahendranagar (approx. 1.5 hrs drive)." }
    },
    {
        id: "api", popular: true, dailyCost: 3000,
        image: "images/apihimal.jpg",
        ne: { name: "अपि हिमाल (Api Himal)", district: "दार्चुला", region: "सुदूरपश्चिम", desc: "सुदूरपश्चिमको सर्वोच्च शिखर (७,१३२ मि.) र साहसिक हिमाली पदयात्रा गन्तव्य।", route: "धनगढी → बैतडी → दार्चुला (लटिनाथ) → मकरीगाड हुँदै बेसक्याम्प ट्रेक।" },
        en: { name: "Api Himal (7,132m)", district: "Darchula", region: "Sudurpashchim", desc: "Highest peak of Sudurpashchim Province offering rugged alpine trekking and rich culture.", route: "Dhangadhi → Baitadi → Darchula (Latinath) → Makarigad base camp trek." }
    },
    {
        id: "badimalika", popular: true, dailyCost: 2600,
        image: "images/badhimalika.jpg",
        ne: { name: "बडिमालिका (Badimalika)", district: "बाजुरा", region: "सुदूरपश्चिम", desc: "२२ पाटन, त्रिवेणी धाम र प्रसिद्ध बडिमालिका भगवती मन्दिर रहेको धार्मिक स्थल।", route: "धनगढी → अछाम (साँफेबगर) → मार्तडी (बाजुरा) हुँदै पैदल यात्रा।" },
        en: { name: "Badimalika Temple & Meadows", district: "Bajura", region: "Sudurpashchim", desc: "Sacred pilgrimage site featuring 22 lush green meadows (Patans) and Triveni Dham.", route: "Dhangadhi → Achham (Sanfebagar) → Martadi (Bajura) trek." }
    },
    {
        id: "ramaroshan", popular: false, dailyCost: 2100,
        image:"images/marang.jpg",
        ne: { name: "रामारोशन (Ramaroshan)", district: "अछाम", region: "सुदूरपश्चिम", desc: "'बाह्र बण्ड, अठार खण्ड' को नामले चिनिने तालैताल र पाटनहरूको सुन्दर क्षेत्र।", route: "धनगढी → डडेल्धुरा → डोटी → मंगलसेन (अछाम) → मुजाबगर हुँदै जिप/पैदल।" },
        en: { name: "Ramaroshan Wetland", district: "Achham", region: "Sudurpashchim", desc: "Famous as '12 Lakes, 18 Meadows' surrounded by rhododendron forests and hills.", route: "Dhangadhi → Doti → Mangalsen (Achham) → Mujabagar via jeep/trek." }
    },
    {
        id: "garva", popular: false, dailyCost: 1500,
        image: "images/garva.jpg",
        ne: { name: "गर्भा दरबार (Garva Durbar)", district: "कैलाली", region: "सुदूरपश्चिम", desc: "चुरे पहाडमा अवस्थित राणाकालीन ऐतिहासिक दरबार र उत्कृष्ट हाइकिङ गन्तव्य।", route: "रुट १: धनगढी → अत्तरिया → सहजपुर → निगाली हुँदै खैराला। रुट २: चौमाला हुँदै हाइकिङ।" },
        en: { name: "Garva Durbar (Chure)", district: "Kailali", region: "Sudurpashchim", desc: "Historic Rana-era palace nestled in the Chure hills, great for short hikes and bike rides.", route: "Route 1: Dhangadhi → Attariya → Sahajpur → Nigali → Khairala. Route 2: Via Chaumala hike." }
    },
    {
        id: "bajhang", popular: false, dailyCost: 3100,
        image: "images/surma.jpg ",
        ne: { name: "साइपाल हिमाल र सुर्मा सरोवर", district: "बझाङ", region: "सुदूरपश्चिम", desc: "बझाङका पवित्र धार्मिक ताल सुर्मा सरोवर र ७,०३१ मिटर अग्लो साइपाल हिमाल।", route: "धनगढी → खोड्पे → चैनपुर (बझाङ) हुँदै काँडा वा सुर्मा गाउँतर्फ ट्रेकिङ।" },
        en: { name: "Saipal Himal & Surma Sarovar", district: "Bajhang", region: "Sudurpashchim", desc: "Sacred alpine lake Surma Sarovar and the majestic 7,031m Saipal peak in Bajhang.", route: "Dhangadhi → Khodpe → Chainpur (Bajhang) → Kanda or Surma trek." }
    },
   
   
];

// ३. पहाड, हिमाल र तराईका स्थानीय होटल तथा होमस्टेहरू
const hotels = [
    {
        ne: { name: "झिग्राना तथा खप्तड होमस्टे", loc: "झिग्राना / बीचपानी (डोटी - खप्तड मार्ग)", spec: "खप्तड जाने पदयात्रीका लागि स्थानीय कोदोको रोटी, सिस्नु, भटमास र न्यानो बास।", price: "रु. १,२०० – १,५०० / रात" },
        en: { name: "Jhigrana & Khaptad Homestay", loc: "Jhigrana / Bichpani (Doti - Khaptad Trail)", spec: "Cozy mountain stay for Khaptad trekkers with local millet bread, organic dal & tea.", price: "NPR 1,200 – 1,500 / night" }
    },
    {
        ne: { name: "अपि बेसक्याम्प तथा लटिनाथ लज", loc: "लटिनाथ / मकरीगाड (दार्चुला - अपि मार्ग)", spec: "अपि हिमाल जाने पर्यटकका लागि स्थानीय परिकार, दालभात र ट्रेकिङ गाइड सम्पर्क।", price: "रु. १,३०० – १,८०० / रात" },
        en: { name: "Api Base Camp & Latinath Lodge", loc: "Latinath / Makarigad (Darchula - Api Trail)", spec: "Basic mountain lodges offering hot meals, lodging, and local porter/guide support.", price: "NPR 1,300 – 1,800 / night" }
    },
    {
        ne: { name: "चैनपुर तथा सुर्मा सामुदायिक होमस्टे", loc: "चैनपुर / सुर्मा गाउँ (बझाङ)", spec: "साइपाल र सुर्मा सरोवर यात्राका क्रममा बझाङ्गी संस्कृति र अर्गानिक खानाको अनुभव।", price: "रु. १,२०० – १,६०० / रात" },
        en: { name: "Chainpur & Surma Community Homestay", loc: "Chainpur / Surma Village (Bajhang)", spec: "Authentic Bajhangi hospitality and organic meals on the way to Saipal & Surma Sarovar.", price: "NPR 1,200 – 1,600 / night" }
    },
    {
        ne: { name: "मार्तडी तथा रामारोशन इको लज", loc: "मार्तडी (बाजुरा) र मुजाबगर (अछाम)", spec: "बडिमालिका र रामारोशन जाने यात्रुहरूका लागि स्थानीय लज तथा टेन्ट क्याम्पिङ सुविधा।", price: "रु. १,२०० – १,७०० / रात" },
        en: { name: "Martadi & Ramaroshan Eco Lodge", loc: "Martadi (Bajura) & Mujabagar (Achham)", spec: "Convenient lodges and camping arrangements for Badimalika and Ramaroshan visitors.", price: "NPR 1,200 – 1,700 / night" }
    },
    {
        ne: { name: "सहजपुर तथा निगाली स्थानीय खाजा घर", loc: "सहजपुर / निगाली (चुरे - गर्भा दरबार मार्ग)", spec: "गर्भा दरबार जाने बाटोमा पहाडी लोकल कुखुरा, सेलरोटी र चिया-नास्ताको व्यवस्था।", price: "रु. ८०० – १,२०० / रात" },
        en: { name: "Sahajpur & Nigali Local Guest House", loc: "Sahajpur / Nigali (Chure - Garva Durbar Route)", spec: "Local hill cuisine, organic tea, and overnight stay en route to Garva Durbar.", price: "NPR 800 – 1,200 / night" }
    },
    {
        ne: { name: "रानाथारू होमस्टे र धनगढी होटलहरू", loc: "भादा (कैलाली) र रानाथारू गाउँ (कञ्चनपुर)", spec: "शुक्लाफाँटा घुम्न आउनेका लागि थारू संस्कृति, ढिक्री, घोंगी र आरामदायी होटल।", price: "रु. १,२०० – ३,५०० / रात" },
        en: { name: "Rana Tharu Homestay & Dhangadhi Hotels", loc: "Bhada (Kailali) & Kanchanpur (Shuklaphanta)", spec: "Traditional Tharu cultural homestay near Shuklaphanta plus modern hotels in Dhangadhi.", price: "NPR 1,200 – 3,500 / night" }
    }
];

// भाषा परिवर्तन गर्ने मुख्य फङ्सन
function toggleLanguage() {
    currentLang = currentLang === "ne" ? "en" : "ne";
    renderAll();
}

// पूरै पेज अपडेट गर्ने फङ्सन
function renderAll() {
    const t = uiText[currentLang];

    document.getElementById("nav-logo").innerText = t.logo;
    document.getElementById("nav-home").innerText = t.navHome;
    document.getElementById("nav-popular").innerText = t.navPopular;
    document.getElementById("nav-district").innerText = t.navDistrict;
    document.getElementById("nav-hotels").innerText = t.navHotels;
    document.getElementById("nav-guide").innerText = t.navGuide;
    document.getElementById("nav-map").innerText = t.navMap;
    document.getElementById("nav-gallery").innerText = t.navGallery;
    document.getElementById("nav-contact").innerText = t.navContact;
    document.getElementById("langToggle").innerText = t.langBtn;

    document.getElementById("hero-title").innerText = t.heroTitle;
    document.getElementById("hero-desc").innerText = t.heroDesc;
    document.getElementById("hero-btn").innerText = t.heroBtn;

    document.getElementById("sec-popular").innerText = t.secPopular;
    document.getElementById("sub-popular").innerText = t.subPopular;
    document.getElementById("sec-district").innerText = t.secDistrict;
    document.getElementById("sub-district").innerText = t.subDistrict;
    document.getElementById("lbl-district").innerText = t.lblDistrict;

    document.getElementById("sec-hotels").innerText = t.secHotels;
    document.getElementById("sub-hotels").innerText = t.subHotels;

    document.getElementById("sec-guide").innerText = t.secGuide;
    document.getElementById("guide-tips-title").innerText = t.tipsTitle;
    document.getElementById("guide-tips-list").innerHTML = t.tips.map(tip => `<li>${tip}</li>`).join("");

    document.getElementById("calc-title").innerText = t.calcTitle;
    document.getElementById("lbl-calc-place").innerText = t.lblCalcPlace;
    document.getElementById("lbl-calc-days").innerText = t.lblCalcDays;
    document.getElementById("lbl-calc-people").innerText = t.lblCalcPeople;
    document.getElementById("btn-calc").innerText = t.btnCalc;

    document.getElementById("sec-map").innerText = t.secMap;
    document.getElementById("sub-map").innerText = t.subMap;
    document.getElementById("sec-gallery").innerText = t.secGallery;
    document.getElementById("sub-gallery").innerText = t.subGallery;

    document.getElementById("sec-contact").innerText = t.secContact;
    document.getElementById("contact-info-box").innerHTML = t.contactInfo;
    document.getElementById("form-title").innerText = t.formTitle;
    document.getElementById("lbl-name").innerText = t.lblName;
    document.getElementById("lbl-phone").innerText = t.lblPhone;
    document.getElementById("lbl-msg").innerText = t.lblMsg;
    document.getElementById("btn-send").innerText = t.btnSend;
    document.getElementById("footer-text").innerText = t.footer;

    const distSelect = document.getElementById("districtSelect");
    const currentDist = distSelect.value || "all";
    const uniqueDistricts = [...new Set(places.map(p => p[currentLang].district))];
    distSelect.innerHTML = `<option value="all">${t.allDistricts}</option>` +
        uniqueDistricts.map(d => `<option value="${d}" ${d === currentDist ? "selected" : ""}>${d}</option>`).join("");

    const makeCard = (p) => {
        const data = p[currentLang];
        const isSP = p.ne.region === "सुदूरपश्चिम";
        return `
            <div class="card">
                <img src="${p.image}" alt="${data.name}">
                <div class="card-body">
                    <span class="tag ${isSP ? 'tag-sp' : ''}">${data.district} (${data.region})</span>
                    <h3>${data.name}</h3>
                    <p>${data.desc}</p>
                    <div class="route-info"><strong>${t.routeLabel}</strong> ${data.route}</div>
                </div>
            </div>
        `;
    };

    document.getElementById("popular-grid").innerHTML = places.filter(p => p.popular).map(makeCard).join("");
    const selectedDist = distSelect.value;
    const filteredPlaces = selectedDist === "all" ? places : places.filter(p => p[currentLang].district === selectedDist);
    document.getElementById("district-grid").innerHTML = filteredPlaces.map(makeCard).join("");

    document.getElementById("hotels-grid").innerHTML = hotels.map(h => {
        const hd = h[currentLang];
        return `
            <div class="hotel-card">
                <h4>${hd.name}</h4>
                <p><strong>${currentLang === 'ne' ? 'स्थान:' : 'Location:'}</strong> ${hd.loc}</p>
                <p><strong>${currentLang === 'ne' ? 'विशेषता:' : 'Highlights:'}</strong> ${hd.spec}</p>
                <p style="margin-top:8px; color:#15803d; font-weight:bold;">${hd.price}</p>
            </div>
        `;
    }).join("");

    document.getElementById("calcPlace").innerHTML = places.map(p =>
        `<option value="${p.dailyCost}">${p[currentLang].name} (${currentLang === 'ne' ? 'रु.' : 'NPR'} ${p.dailyCost}/${currentLang === 'ne' ? 'दिन' : 'day'})</option>`
    ).join("");

    document.getElementById("gallery-grid").innerHTML = places.map(p =>
        `<img src="${p.image}" alt="${p[currentLang].name}" title="${p[currentLang].name}">`
    ).join("");
}

function calculateBudget() {
    const cost = Number(document.getElementById("calcPlace").value);
    const days = Number(document.getElementById("calcDays").value);
    const people = Number(document.getElementById("calcPeople").value);
    const total = cost * days * people;
    const res = document.getElementById("budgetResult");
    res.style.display = "block";
    res.innerHTML = currentLang === "ne"
        ? `${people} जनाको ${days} दिनको अनुमानित कुल खर्च: <strong>रु. ${total.toLocaleString()}</strong>`
        : `Estimated Total Cost for ${people} person(s) for ${days} day(s): <strong>NPR ${total.toLocaleString()}</strong>`;
}

function submitContact(e) {
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    const res = document.getElementById("contactSuccess");
    res.style.display = "block";
    res.innerHTML = currentLang === "ne"
        ? `धन्यवाद <strong>${name}</strong>! तपाईंको सन्देश सफलतापूर्वक पठाइयो।`
        : `Thank you <strong>${name}</strong>! Your inquiry has been received.`;
}
// प्रत्येक ठाउँको अतिरिक्त विस्तृत डेटा (Modal मा देखाउन)
const extraDetails = {
    khaptad: {
        altitude: "३,००० मिटर", duration: "३ – ४ दिन", season: "असोज–मंसिर र चैत–जेठ",
        ne: { full: "खप्तड राष्ट्रिय निकुञ्ज सुदूरपश्चिमका चार जिल्ला (डोटी, अछाम, बझाङ र बाजुरा) को संगममा फैलिएको छ। यहाँ २२ वटा विशाल हरिया पाटन, त्रिवेणी धाम, खप्तड बाबाको आश्रम र नागढुङ्गा जस्ता ऐतिहासिक स्थल छन्।", stay: "झिग्राना होमस्टे, बीचपानी र खप्तड आर्मी ब्यारेक नजिकका गेस्ट हाउस।" },
        en: { full: "Khaptad National Park spans across Doti, Achham, Bajhang, and Bajura. Famous for 22 rolling meadows (Patans), Triveni Dham, and Khaptad Baba Ashram.", stay: "Jhigrana Homestay, Bichpani, and basic lodges near Khaptad headquarters." }
    },
    shuklaphanta: {
        altitude: "१७४ – १,३८६ मिटर", duration: "१ – २ दिन", season: "कात्तिक – चैत",
        ne: { full: "शुक्लाफाँटा राष्ट्रिय निकुञ्ज ३०५ वर्ग कि.मि. मा फैलिएको छ। यहाँ २,००० भन्दा बढी बाह्रसिंगाको झुण्ड, पाटेबाघ, एकसिंगे गैंडा र रानी ताल अवलोकन गर्न सकिन्छ।", stay: "रानाथारू सामुदायिक होमस्टे (महेन्द्रनगर) र धनगढीका होटलहरू।" },
        en: { full: "Covering 305 sq. km, Shuklaphanta hosts the world's largest herd of swamp deer (2,000+), Bengal tigers, rhinos, and Rani Tal.", stay: "Rana Tharu Community Homestay (Mahendranagar) and Dhangadhi hotels." }
    },
    api: {
        altitude: "७,१३२ मिटर", duration: "६ – ८ दिन", season: "असोज–मंसिर र चैत–जेठ",
        ne: { full: "अपि हिमाल सुदूरपश्चिमको सबैभन्दा अग्लो हिमाल हो। अपि–नाम्पा संरक्षण क्षेत्र भित्र पर्ने यो मार्गमा हिमाली झरना, यार्सागुम्बा पाइने पाटन र ब्याँसी संस्कृतिको अनुभव गर्न पाइन्छ।", stay: "लटिनाथ, मकरीगाड र धौलीओडारका स्थानीय लज तथा टेन्ट क्याम्प।" },
        en: { full: "At 7,132m, Api Himal is the highest peak in Sudurpashchim, located inside Api-Nampa Conservation Area with dramatic glaciers and Byansi culture.", stay: "Local lodges at Latinath, Makarigad, and camping at Base Camp." }
    },
    badimalika: {
        altitude: "४,२१४ मिटर", duration: "४ – ५ दिन", season: "साउन–भदौ (मेला) र असोज–कात्तिक",
        ne: { full: "बाजुरा जिल्लामा पर्ने बडिमालिका प्रसिद्ध शक्तिपीठ हो। यहाँका २२ पाटनमा फुल्ने रंगीचंगी फूलहरू, त्रिवेणी धाम र नाट्यश्वरी मन्दिर मुख्य आकर्षण हुन्।", stay: "मार्तडीका होटलहरू र यात्रा मार्गमा स्थानीय अस्थायी टहरा/टेन्ट।" },
        en: { full: "Located in Bajura, Badimalika is a revered Shakti Peeth surrounded by 22 alpine meadows, wildflowers, and Triveni Dham.", stay: "Hotels in Martadi and seasonal pilgrim shelters/tents along the trail." }
    },
    ramaroshan: {
        altitude: "२,५०० – ३,७९२ मिटर", duration: "३ – ४ दिन", season: "असोज–मंसिर र चैत–जेठ",
        ne: { full: "अछामको रामारोशन 'बाह्र बण्ड, अठार खण्ड' अर्थात् १२ वटा ताल र १८ वटा ठूला पाटनहरूको संगम हो। जिगाले ताल र किनीमिनी पाटन यहाँका मुख्य आकर्षण हुन्।", stay: "मुजाबगर र रामारोशन क्षेत्रका स्थानीय इको लज तथा होमस्टे।" },
        en: { full: "Ramaroshan in Achham is renowned as '12 Lakes and 18 Meadows', featuring Jingale Lake and lush rhododendron forests.", stay: "Local eco-lodges and homestays at Mujabagar and Ramaroshan." }
    },
    garva: {
        altitude: "करिब १,८०० मिटर", duration: "१ – २ दिन", season: "असोज – चैत",
        ne: { full: "कैलालीको चुरे गाउँपालिका–४ खैरालामा अवस्थित गर्भा दरबार वि.सं. १९८४ मा खड्ग शमशेरले बनाएका हुन्। धनगढीबाट नजिकैको उत्कृष्ट ऐतिहासिक तथा हाइकिङ गन्तव्य हो।", stay: "सहजपुर र निगालीका स्थानीय खाजा घर तथा धनगढीका होटल।" },
        en: { full: "Built in 1984 BS by Khadga Shumsher in Chure-4, Kailali, Garva Durbar is an iconic historic ruin ideal for short hikes from Dhangadhi.", stay: "Local guest houses at Sahajpur/Nigali or hotels in Dhangadhi." }
    },
    bajhang: {
        altitude: "४,३०० – ७,०३१ मिटर", duration: "५ – ८ दिन", season: "साउन–भदौ र असोज–कात्तिक",
        ne: { full: "बझाङ जिल्लामा पवित्र धार्मिक ताल सुर्मा सरोवर (४,३०० मि.) र ७,०३१ मिटर अग्लो साइपाल हिमाल पर्दछन्। जनैपूर्णिमामा यहाँ भव्य मेला लाग्छ।", stay: "चैनपुर, सुर्मा गाउँ र काँडा (साइपाल) का स्थानीय होमस्टे तथा क्याम्पिङ।" },
        en: { full: "Bajhang is home to the sacred Surma Sarovar lake (4,300m) and the towering 7,031m Saipal Himal, offering peaceful virgin trails.", stay: "Community homestays in Chainpur, Surma village, and camping near Saipal." }
    },
    pokhara: {
        altitude: "८२२ मिटर", duration: "२ – ४ दिन", season: "वर्षैभरि (असोज–चैत उत्तम)",
        ne: { full: "पोखरा नेपालको प्रमुख पर्यटकीय राजधानी हो। फेवाताल, साराङकोटको सूर्योदय, डेभिड फल्स, गुप्तेश्वर गुफा र प्याराग्लाइडिङ यहाँका मुख्य आकर्षण हुन्।", stay: "लेकसाइड पोखराका हजारौँ होटल तथा रिसोर्टहरू।" },
        en: { full: "Pokhara is Nepal's adventure capital, famous for Phewa Lake, Sarangkot sunrise, Davis Falls, and paragliding.", stay: "Wide range of hotels and resorts in Lakeside, Pokhara." }
    },
    everest: {
        altitude: "५,३६४ मिटर (EBC)", duration: "१२ – १४ दिन", season: "असोज–मंसिर र चैत–जेठ",
        ne: { full: "सगरमाथा आधार शिविर विश्वकै चर्चित पदयात्रा मार्ग हो। नाम्चे बजार, तेङबोचे गुम्बा, कालापत्थर र विश्वको सर्वोच्च शिखर सगरमाथाको नजिकबाट दर्शन गर्न सकिन्छ।", stay: "लुक्ला, नाम्चे बजार, दिङबोचे र गोरक्शेपका टी-हाउस (Tea Houses)।" },
        en: { full: "Everest Base Camp is the world's most iconic trek, passing through Namche Bazaar, Tengboche Monastery, and Kala Patthar.", stay: "Well-equipped mountain tea houses in Lukla, Namche, and Gorakshep." }
    }
};

// कार्ड बनाउँदा "पूरा विवरण हेर्नुहोस्" बटन थप्ने र सर्च फिल्टर चलाउने
function updateDistrictAndSearch() {
    const t = uiText[currentLang];
    const selectedDist = document.getElementById("districtSelect").value;
    const query = document.getElementById("searchInput").value.toLowerCase().trim();

    const filtered = places.filter(p => {
        const matchDist = selectedDist === "all" || p[currentLang].district === selectedDist;
        const matchText = p.ne.name.toLowerCase().includes(query) ||
                          p.en.name.toLowerCase().includes(query) ||
                          p.ne.district.toLowerCase().includes(query) ||
                          p.en.district.toLowerCase().includes(query);
        return matchDist && matchText;
    });

    const btnLabel = currentLang === "ne" ? "पूरा विवरण हेर्नुहोस् →" : "View Full Details →";
    const makeDetailedCard = (p) => {
        const data = p[currentLang];
        const isSP = p.ne.region === "सुदूरपश्चिम";
        return `
            <div class="card">
                <img src="${p.image}" alt="${data.name}">
                <div class="card-body">
                    <span class="tag ${isSP ? 'tag-sp' : ''}">${data.district} (${data.region})</span>
                    <h3>${data.name}</h3>
                    <p>${data.desc}</p>
                    <button class="btn-detail" onclick="openPlaceModal('${p.id}')">${btnLabel}</button>
                </div>
            </div>
        `;
    };

    document.getElementById("popular-grid").innerHTML = places.filter(p => p.popular).map(makeDetailedCard).join("");
    document.getElementById("district-grid").innerHTML = filtered.length
        ? filtered.map(makeDetailedCard).join("")
        : `<p style="padding:15px; color:#dc2626; font-weight:bold;">${currentLang === 'ne' ? 'माफ गर्नुहोस्, खोजिएको ठाउँ भेटिएन!' : 'No matching destination found!'}</p>`;
}

// पपअप (Modal) खोल्ने र बन्द गर्ने फङ्सनहरू
function openPlaceModal(placeId) {
    const p = places.find(item => item.id === placeId);
    const ex = extraDetails[placeId];
    const data = p[currentLang];
    const exData = ex[currentLang];

    document.getElementById("m-img").src = p.image;
    document.getElementById("m-body").innerHTML = `
        <span class="tag tag-sp">${data.district} (${data.region})</span>
        <h2 style="color:#0f172a; margin-top:5px;">${data.name}</h2>
        <p style="margin-top:10px; color:#334155;">${exData.full}</p>

        <div class="modal-meta">
            <div><strong>${currentLang === 'ne' ? 'उचाइ:' : 'Altitude:'}</strong> ${ex.altitude}</div>
            <div><strong>${currentLang === 'ne' ? 'लाग्ने समय:' : 'Duration:'}</strong> ${ex.duration}</div>
            <div><strong>${currentLang === 'ne' ? 'उपयुक्त मौसम:' : 'Best Season:'}</strong> ${ex.season}</div>
            <div><strong>${currentLang === 'ne' ? 'दैनिक खर्च:' : 'Daily Cost:'}</strong> ${currentLang === 'ne' ? 'रु.' : 'NPR'} ${p.dailyCost}</div>
        </div>

        <div class="modal-section">
            <h4>${currentLang === 'ne' ? 'धनगढीबाट जाने बाटो (Travel Route):' : 'Travel Route from Dhangadhi:'}</h4>
            <p>${data.route}</p>
        </div>

        <div class="modal-section">
            <h4>${currentLang === 'ne' ? 'बास बस्ने तथा खानाको व्यवस्था (Accommodation):' : 'Where to Stay & Eat:'}</h4>
            <p>${exData.stay}</p>
        </div>
    `;
    document.getElementById("placeModal").style.display = "block";
}

function closeModal() {
    document.getElementById("placeModal").style.display = "none";
}

function closeModalOutside(e) {
    if (e.target.id === "placeModal") closeModal();
}

renderAll();
