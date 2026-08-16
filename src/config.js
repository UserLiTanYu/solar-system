// 行星数据配置（由 build.js 注入到单文件 index.html）
window.SOLAR_CONFIG = {
  planetDefs: [
    {
      key:'mercury', name:'水星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_mercury.jpg',
      radiusKm:2439.7, distAU:0.387, mass:'3.30×10²³ kg', periodDays:87.97,
      rotPeriodDays:58.646, axisTilt:0.03, ecc:0.2056, inc:7.0,
      temp:'167°C', moonsKnown:0, drift:0, demoSpin:0.15, hasAtmo:false,
      moons:[]
    },
    {
      key:'venus', name:'金星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_venus_atmosphere.jpg',
      radiusKm:6051.8, distAU:0.723, mass:'4.87×10²⁴ kg', periodDays:224.7,
      rotPeriodDays:-243.025, axisTilt:177.4, ecc:0.0068, inc:3.39,
      temp:'464°C', moonsKnown:0, drift:0, demoSpin:-0.1, hasAtmo:true,
      moons:[]
    },
    {
      key:'earth', name:'地球', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2_no_clouds_4k.jpg',
      radiusKm:6371, distAU:1.0, mass:'5.97×10²⁴ kg', periodDays:365.25,
      rotPeriodDays:0.997, axisTilt:23.44, ecc:0.0167, inc:0,
      temp:'15°C', moonsKnown:1, drift:0, demoSpin:0.3, hasAtmo:true,
      moons:[{r:0.85, speed:0.4, tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_moon.jpg', size:0.12}]
    },
    {
      key:'mars', name:'火星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_mars.jpg',
      radiusKm:3389.5, distAU:1.524, mass:'6.42×10²³ kg', periodDays:687,
      rotPeriodDays:1.026, axisTilt:25.19, ecc:0.0934, inc:1.85,
      temp:'-65°C', moonsKnown:2, drift:0, demoSpin:0.28, hasAtmo:true,
      moons:[{r:0.62, speed:0.7, size:0.045}, {r:0.82, speed:0.5, size:0.035}]
    },
    {
      key:'jupiter', name:'木星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_jupiter.jpg',
      radiusKm:69911, distAU:5.203, mass:'1.90×10²⁷ kg', periodDays:4333,
      rotPeriodDays:0.414, axisTilt:3.13, ecc:0.0489, inc:1.31,
      temp:'-110°C', moonsKnown:95, drift:0.05, demoSpin:0.5, hasAtmo:false,
      moons:[{r:2.1, speed:0.5, size:0.08}, {r:2.6, speed:0.38, size:0.07}, {r:3.2, speed:0.28, size:0.11}, {r:3.9, speed:0.2, size:0.09}]
    },
    {
      key:'saturn', name:'土星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_saturn.jpg',
      radiusKm:58232, distAU:9.537, mass:'5.68×10²⁶ kg', periodDays:10759,
      rotPeriodDays:0.444, axisTilt:26.73, ecc:0.0565, inc:2.49,
      temp:'-140°C', moonsKnown:146, drift:0.04, demoSpin:0.45, hasAtmo:false,
      ring:true,
      moons:[{r:2.4, speed:0.4, size:0.09}, {r:3.0, speed:0.3, size:0.07}, {r:3.8, speed:0.22, size:0.06}]
    },
    {
      key:'uranus', name:'天王星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_uranus.jpg',
      radiusKm:25362, distAU:19.19, mass:'8.68×10²⁵ kg', periodDays:30687,
      rotPeriodDays:-0.718, axisTilt:97.77, ecc:0.0457, inc:0.77,
      temp:'-195°C', moonsKnown:28, drift:0.02, demoSpin:-0.2, hasAtmo:false,
      moons:[{r:1.6, speed:0.5, size:0.06}, {r:2.0, speed:0.35, size:0.05}, {r:2.5, speed:0.25, size:0.04}]
    },
    {
      key:'neptune', name:'海王星', tex:'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_neptune.jpg',
      radiusKm:24622, distAU:30.07, mass:'1.02×10²⁶ kg', periodDays:60190,
      rotPeriodDays:0.671, axisTilt:28.32, ecc:0.0113, inc:1.77,
      temp:'-200°C', moonsKnown:16, drift:0.02, demoSpin:0.25, hasAtmo:false,
      moons:[{r:1.5, speed:0.55, size:0.055}, {r:1.9, speed:0.4, size:0.045}]
    }
  ]
};
