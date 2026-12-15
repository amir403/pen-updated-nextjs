// Cross-cutting headings: WEBSITE OUTLINE.docx. Summaries are editorial navigation aids.
export type CrossCuttingTheme={anchor:string;title:string;text:string;link_href:string;link_label:string};
export const crossCuttingThemes=[
 {id:'safeguarding-psea',title:'Child safeguarding and PSEA',text:'Keeping child safeguarding and protection from sexual exploitation and abuse in view across education programmes.',href:'/contact-us',label:'Contact PEN'},
 {id:'gender-social-inclusion',title:'Gender equality and social inclusion',text:'Recognising barriers to participation and supporting equal learning opportunities.',href:'/what-we-do#girls-education',label:'Girls’ education'},
 {id:'disability-accessibility',title:'Disability inclusion and accessibility',text:'Considering accessibility and the participation of children with disabilities in learning environments.',href:'/what-we-do#inclusive-education',label:'Inclusive education'},
 {id:'climate-disaster-risk',title:'Climate resilience and disaster risk reduction',text:'Considering safer learning environments, resilience and risks that can interrupt education.',href:'/what-we-do#school-infrastructure',label:'Learning environments'},
 {id:'community-participation',title:'Community participation',text:'Engaging families and communities in children’s education and wellbeing.',href:'/what-we-do#community-wellbeing',label:'Community engagement'},
 {id:'evidence-accountability',title:'Evidence-based programming and accountability',text:'Using monitoring, learning and shared information to inform education programmes.',href:'/impact',label:'Explore impact and evidence'},
];
// Existing logo assets already used on the sourced supporters page.
export type Partner={name:string;logo:string;url:string|null};
export const existingPartners:Partner[]=[
 {name:'ABS & Co.',logo:'/images/ABS-Co.png',url:null},
 {name:'Agha Shahid & Associates',logo:'/images/Agha-Shahid-Associates.jpg',url:null},
 {name:'AGP',logo:'/images/AGP.jpg',url:null},
 {name:'Al-Fateh',logo:'/images/Al-Fateh.png',url:null},
 {name:'Excel Group',logo:'/images/Excel-Group-Logo.jpg',url:null},
];
export type ImpactFigure={value:string;label:string};
export const publishedImpact:ImpactFigure[]=[
 {"value": "480", "label": "Adopted schools"},
 {"value": "45,408", "label": "Enrolled students"},
 {"value": "26", "label": "Districts across Pakistan"},
];
