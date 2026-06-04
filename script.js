const provinces = [
  {
    id: "shanxi",
    name: "山西",
    subtitle: "表里山河，能源与材料底色深厚",
    color: "#1f6b59",
    image: "assets/campus-ai-shanxi.png",
    description: "高校布局以太原为核心，工科、能源、材料、医学与师范方向辨识度强。",
    tags: ["能源转型", "材料化工", "医学师范"]
  },
  {
    id: "hebei",
    name: "河北",
    subtitle: "拱卫京津，制造与交通连接紧密",
    color: "#2d6f93",
    image: "assets/campus-ai-hebei.png",
    description: "依托环京津区位，装备制造、交通、师范、医学和新材料方向具备发展空间。",
    tags: ["京津冀", "装备制造", "交通土木"]
  },
  {
    id: "shandong",
    name: "山东",
    subtitle: "山海相拥，海洋与产业基础扎实",
    color: "#9d3d32",
    image: "assets/campus-ai-shandong.png",
    description: "济南、青岛等城市高校资源密集，海洋、医学、材料、农业与财经类优势突出。",
    tags: ["海洋经济", "医学农业", "财经管理"]
  },
  {
    id: "henan",
    name: "河南",
    subtitle: "中原腹地，人口与交通优势显著",
    color: "#b8872d",
    image: "assets/campus-ai-henan.png",
    description: "以郑州为枢纽，医学、农学、材料、师范和信息工程方向持续提升。",
    tags: ["中原城市群", "医学农学", "信息工程"]
  }
];

const universities = [
  ["hebei", "河北大学", "保定"],
  ["hebei", "河北工程大学", "邯郸"],
  ["hebei", "河北地质大学", "石家庄"],
  ["hebei", "河北工业大学", "天津"],
  ["hebei", "华北理工大学", "唐山"],
  ["hebei", "河北科技大学", "石家庄"],
  ["hebei", "河北建筑工程学院", "张家口"],
  ["hebei", "河北水利电力学院", "沧州"],
  ["hebei", "河北农业大学", "保定"],
  ["hebei", "河北医科大学", "石家庄"],
  ["hebei", "河北北方学院", "张家口"],
  ["hebei", "承德医学院", "承德"],
  ["hebei", "河北师范大学", "石家庄"],
  ["hebei", "保定学院", "保定"],
  ["hebei", "河北民族师范学院", "承德"],
  ["hebei", "唐山师范学院", "唐山"],
  ["hebei", "廊坊师范学院", "廊坊"],
  ["hebei", "衡水学院", "衡水"],
  ["hebei", "石家庄学院", "石家庄"],
  ["hebei", "邯郸学院", "邯郸"],
  ["hebei", "邢台学院", "邢台"],
  ["hebei", "沧州师范学院", "沧州"],
  ["hebei", "石家庄铁道大学", "石家庄"],
  ["hebei", "燕山大学", "秦皇岛"],
  ["hebei", "河北科技师范学院", "秦皇岛"],
  ["hebei", "唐山学院", "唐山"],
  ["hebei", "应急管理大学", "廊坊"],
  ["hebei", "中国人民警察大学", "廊坊"],
  ["hebei", "河北体育学院", "石家庄"],
  ["hebei", "河北金融学院", "保定"],
  ["hebei", "北华航天工业学院", "廊坊"],
  ["hebei", "河北经贸大学", "石家庄"],
  ["hebei", "中央司法警官学院", "保定"],
  ["hebei", "河北工业职业技术大学", "石家庄"],
  ["hebei", "河北科技工程职业技术大学", "邢台"],
  ["hebei", "河北石油职业技术大学", "承德"],
  ["hebei", "河北中医药大学", "石家庄"],
  ["hebei", "张家口学院", "张家口"],
  ["hebei", "河北环境工程学院", "秦皇岛"],
  ["hebei", "唐山工业职业技术大学", "唐山"],
  ["hebei", "邢台医学院", "邢台"],
  ["shanxi", "山西大学", "太原"],
  ["shanxi", "太原科技大学", "太原"],
  ["shanxi", "中北大学", "太原"],
  ["shanxi", "太原理工大学", "太原"],
  ["shanxi", "山西农业大学", "晋中"],
  ["shanxi", "山西医科大学", "太原"],
  ["shanxi", "长治医学院", "长治"],
  ["shanxi", "山西师范大学", "太原"],
  ["shanxi", "太原师范学院", "太原"],
  ["shanxi", "山西大同大学", "大同"],
  ["shanxi", "晋中学院", "晋中"],
  ["shanxi", "长治学院", "长治"],
  ["shanxi", "运城学院", "运城"],
  ["shanxi", "忻州师范学院", "忻州"],
  ["shanxi", "山西财经大学", "太原"],
  ["shanxi", "山西中医药大学", "太原"],
  ["shanxi", "吕梁学院", "吕梁"],
  ["shanxi", "太原学院", "太原"],
  ["shanxi", "山西警察学院", "太原"],
  ["shanxi", "山西工程科技职业大学", "太原"],
  ["shanxi", "山西工学院", "朔州"],
  ["shanxi", "山西电子科技学院", "临汾"],
  ["shanxi", "山西科技学院", "晋城"],
  ["shanxi", "太原工业学院", "太原"],
  ["shanxi", "山西传媒学院", "太原"],
  ["shanxi", "山西工程技术学院", "阳泉"],
  ["shanxi", "山西能源学院", "晋中"],
  ["shanxi", "山西文化旅游职业大学", "太原"],
  ["shandong", "山东大学", "济南"],
  ["shandong", "中国海洋大学", "青岛"],
  ["shandong", "山东科技大学", "青岛"],
  ["shandong", "中国石油大学（华东）", "青岛"],
  ["shandong", "青岛科技大学", "青岛"],
  ["shandong", "济南大学", "济南"],
  ["shandong", "青岛理工大学", "青岛"],
  ["shandong", "山东建筑大学", "济南"],
  ["shandong", "齐鲁工业大学", "济南"],
  ["shandong", "山东理工大学", "淄博"],
  ["shandong", "山东农业大学", "泰安"],
  ["shandong", "青岛农业大学", "青岛"],
  ["shandong", "山东第二医科大学", "潍坊"],
  ["shandong", "山东第一医科大学", "济南"],
  ["shandong", "山东医药大学", "滨州"],
  ["shandong", "山东中医药大学", "济南"],
  ["shandong", "济宁医学院", "济宁"],
  ["shandong", "山东师范大学", "济南"],
  ["shandong", "曲阜师范大学", "济宁"],
  ["shandong", "聊城大学", "聊城"],
  ["shandong", "德州学院", "德州"],
  ["shandong", "山东航空学院", "滨州"],
  ["shandong", "鲁东大学", "烟台"],
  ["shandong", "临沂大学", "临沂"],
  ["shandong", "泰山学院", "泰安"],
  ["shandong", "济宁学院", "济宁"],
  ["shandong", "菏泽学院", "菏泽"],
  ["shandong", "山东财经大学", "济南"],
  ["shandong", "山东体育学院", "济南"],
  ["shandong", "山东艺术学院", "济南"],
  ["shandong", "枣庄学院", "枣庄"],
  ["shandong", "山东工艺美术学院", "济南"],
  ["shandong", "青岛大学", "青岛"],
  ["shandong", "烟台大学", "烟台"],
  ["shandong", "潍坊学院", "潍坊"],
  ["shandong", "山东警察学院", "济南"],
  ["shandong", "山东交通学院", "济南"],
  ["shandong", "山东工商学院", "烟台"],
  ["shandong", "山东女子学院", "济南"],
  ["shandong", "山东石油化工学院", "东营"],
  ["shandong", "山东政法学院", "济南"],
  ["shandong", "齐鲁师范学院", "济南"],
  ["shandong", "山东青年政治学院", "济南"],
  ["shandong", "山东管理学院", "济南"],
  ["shandong", "山东农业工程学院", "济南"],
  ["shandong", "日照职业技术大学", "日照"],
  ["shandong", "滨州职业技术大学", "滨州"],
  ["shandong", "淄博职业技术大学", "淄博"],
  ["shandong", "康复大学", "青岛"],
  ["henan", "华北水利水电大学", "郑州"],
  ["henan", "郑州大学", "郑州"],
  ["henan", "河南理工大学", "焦作"],
  ["henan", "郑州轻工业大学", "郑州"],
  ["henan", "河南工业大学", "郑州"],
  ["henan", "河南科技大学", "洛阳"],
  ["henan", "中原工学院", "郑州"],
  ["henan", "河南农业大学", "郑州"],
  ["henan", "河南科技学院", "新乡"],
  ["henan", "河南牧业经济学院", "郑州"],
  ["henan", "河南中医药大学", "郑州"],
  ["henan", "河南医药大学", "新乡"],
  ["henan", "河南大学", "开封"],
  ["henan", "河南师范大学", "新乡"],
  ["henan", "信阳师范大学", "信阳"],
  ["henan", "周口师范学院", "周口"],
  ["henan", "安阳师范学院", "安阳"],
  ["henan", "许昌学院", "许昌"],
  ["henan", "南阳师范学院", "南阳"],
  ["henan", "洛阳师范学院", "洛阳"],
  ["henan", "商丘师范学院", "商丘"],
  ["henan", "河南财经政法大学", "郑州"],
  ["henan", "郑州航空工业管理学院", "郑州"],
  ["henan", "黄淮学院", "驻马店"],
  ["henan", "平顶山学院", "平顶山"],
  ["henan", "郑州工程技术学院", "郑州"],
  ["henan", "洛阳理工学院", "洛阳"],
  ["henan", "新乡学院", "新乡"],
  ["henan", "信阳农林学院", "信阳"],
  ["henan", "河南工学院", "新乡"],
  ["henan", "安阳工学院", "安阳"],
  ["henan", "河南工程学院", "郑州"],
  ["henan", "河南财政金融学院", "郑州"],
  ["henan", "南阳理工学院", "南阳"],
  ["henan", "河南城建学院", "平顶山"],
  ["henan", "河南警察学院", "郑州"],
  ["henan", "郑州警察学院", "郑州"],
  ["henan", "郑州师范学院", "郑州"],
  ["henan", "黄河水利职业技术大学", "开封"],
  ["henan", "河南工业职业技术大学", "南阳"],
  ["henan", "河南体育学院", "郑州"]
].map(([province, name, city]) => ({
  province,
  name,
  city,
  type: inferSchoolType(name),
  focus: inferSchoolFocus(name),
  badges: inferSchoolBadges(name)
}));

function inferSchoolBadges(name) {
  const badgeMap = {
    "山东大学": ["985", "211"],
    "中国海洋大学": ["985", "211"],
    "太原理工大学": ["211"],
    "河北工业大学": ["211"],
    "中国石油大学（华东）": ["211"],
    "郑州大学": ["211"]
  };

  return badgeMap[name] || [];
}

function inferSchoolType(name) {
  if (name.includes("医药") || name.includes("医科") || name.includes("中医") || name.includes("医学院") || name.includes("康复")) return "医学类";
  if (name.includes("师范")) return "师范类";
  if (name.includes("农业") || name.includes("农林") || name.includes("牧业")) return "农林类";
  if (name.includes("财经") || name.includes("经贸") || name.includes("金融") || name.includes("工商") || name.includes("管理")) return "财经管理类";
  if (name.includes("警察") || name.includes("警官") || name.includes("政法") || name.includes("司法")) return "政法公安类";
  if (name.includes("体育")) return "体育类";
  if (name.includes("艺术") || name.includes("美术") || name.includes("传媒")) return "艺术传媒类";
  if (name.includes("水利") || name.includes("电力") || name.includes("工业") || name.includes("理工") || name.includes("科技") || name.includes("工程") || name.includes("建筑") || name.includes("铁道") || name.includes("航天") || name.includes("航空") || name.includes("石油") || name.includes("地质") || name.includes("交通") || name.includes("工学院") || name.includes("职业技术大学")) return "理工类";
  if (name.includes("海洋")) return "海洋类";
  return "综合类";
}

function inferSchoolFocus(name) {
  if (name.includes("医药") || name.includes("医科") || name.includes("中医") || name.includes("医学院") || name.includes("康复")) return "医学、药学、公共卫生与健康服务";
  if (name.includes("师范")) return "教师教育、基础学科与区域教育";
  if (name.includes("农业") || name.includes("农林") || name.includes("牧业")) return "农学、生命科学、食品与乡村产业";
  if (name.includes("财经") || name.includes("经贸") || name.includes("金融") || name.includes("工商") || name.includes("管理")) return "财经、管理、贸易与公共治理";
  if (name.includes("警察") || name.includes("警官") || name.includes("政法") || name.includes("司法")) return "法学、公安、司法与社会治理";
  if (name.includes("体育")) return "体育教育、运动训练与健康管理";
  if (name.includes("艺术") || name.includes("美术") || name.includes("传媒")) return "艺术创作、设计、传媒与文化传播";
  if (name.includes("水利") || name.includes("电力")) return "水利、电力、能源与工程建设";
  if (name.includes("石油")) return "石油工程、化工、地质与能源储运";
  if (name.includes("海洋")) return "海洋科学、水产、食品与蓝色经济";
  if (name.includes("航空") || name.includes("航天")) return "航空航天、机械、电子与工程管理";
  if (name.includes("建筑") || name.includes("城建")) return "建筑、土木、城乡规划与工程管理";
  if (name.includes("交通") || name.includes("铁道")) return "交通运输、土木、物流与轨道工程";
  if (name.includes("工业") || name.includes("理工") || name.includes("科技") || name.includes("工程") || name.includes("工学院") || name.includes("职业技术大学")) return "工科应用、智能制造、材料与信息技术";
  return "综合学科、区域服务与应用型人才培养";
}

const provinceGrid = document.querySelector("#provinceGrid");
const universityGrid = document.querySelector("#universityGrid");
const filterButtons = document.querySelectorAll(".filter-chip");

function renderProvinces() {
  provinceGrid.innerHTML = provinces.map((province) => `
    <article class="province-card">
      <div class="province-top" style="background:${province.color}">
        <h3>${province.name}</h3>
        <p>${province.subtitle}</p>
      </div>
      <div class="province-body">
        <p>${province.description}</p>
        <div class="tag-row">
          ${province.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

function renderUniversities(filter = "all") {
  const visibleSchools = filter === "all"
    ? universities
    : universities.filter((school) => school.province === filter);

  universityGrid.innerHTML = visibleSchools.map((school) => {
    const province = provinces.find((item) => item.id === school.province);

    return `
      <article class="university-card">
        <div class="school-media">
          <img src="${province.image}" alt="${school.name}校园主题配图" loading="lazy">
        </div>
        <header>
          <div>
            <h3>${school.name}</h3>
            <p>${school.city}</p>
          </div>
          <span class="meta-pill">${province.name}</span>
        </header>
        <p class="school-type">${school.type}</p>
        ${school.badges.length ? `
          <div class="school-badges" aria-label="${school.name}高校层次标签">
            ${school.badges.map((badge) => `<span>${badge}</span>`).join("")}
          </div>
        ` : ""}
        <p>${school.focus}</p>
      </article>
    `;
  }).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderUniversities(button.dataset.filter);
  });
});

renderProvinces();
renderUniversities();
