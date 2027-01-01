const drinks = Array.from({length:22},(_,i)=>({src:`/assets/drink-${String(i+1).padStart(2,'0')}.jpg`,captionAr:'مشروب من شغلي',captionEn:'Signature drink'}));
module.exports = {
  profile:{
    nameAr:'سامح محمود خليل بكر', nameEn:'Sameh Mahmoud Khalil Bakr',
    titleAr:'هيد باريستا ومدير فرع', titleEn:'Head Barista & Store Manager',
    locationAr:'الرياض، المملكة العربية السعودية', locationEn:'Riyadh, Saudi Arabia',
    taglineAr:'خبرة من 2017 في القهوة المختصة وإدارة الفروع وتدريب الفرق وتجربة الضيوف.',
    taglineEn:'Coffee and café operations experience since 2017 — branch management, team training and guest experience.',
    aboutAr:'سامح محمود خليل بكر، هيد باريستا ومدير فرع دانكن في الرياض. بدأ مساره باريستا في الساحل الشمالي بمصر في يناير 2017، ثم ترقّى إلى هيد باريستا في مطعم وكافيه الفارس بالساحل الشمالي، وبعده مطعم وكافيه الوطنية في طنطا. في السعودية واصل كهيد باريستا في كافيه نيلوفر ثم مطعم أنيس، قبل أن يتولى إدارة فرع دانكن في الرياض منذ سبتمبر 2024. مثّل منطقة الرياض في نهائيات بطولة دانكن العالمية للباريستا 2026، بعد شهادة تميّز في المنافسة الإقليمية 2025. خبرته تشمل تدريب الباريستا وقيادة الفريق، تشغيل الكافيهات، ضبط المخزون وإدارته، تجربة العملاء، التعامل مع النقدية، ضمان الجودة، وتطوير المنيو. هدفه القادم الترقّي إلى مدير منطقة، وهو يطوّر نفسه باستمرار في إدارة العمليات وقيادة الفرق.',
    aboutEn:'Sameh Mahmoud Khalil Bakr is a Head Barista and Dunkin’ Store Manager in Riyadh. He started as a Barista on Egypt’s North Coast in January 2017, progressed to Head Barista at Al Faris Restaurant & Café and Al Watanya in Tanta, then continued in Saudi Arabia at Nilover Café and Anis Restaurant before managing a Dunkin’ store in Riyadh from September 2024. He represented the Riyadh Region in the 2026 Dunkin’ International Barista Championship Country Finals, following a 2025 regional Certificate of Excellence. His expertise covers barista training, team leadership, café operations, inventory control, customer experience, cash handling, quality assurance and menu development. His next goal is promotion to Area Manager, and he continuously develops himself in operations management and team leadership.',
    heroImage:'/assets/hero-trophy.jpg', aboutImage:'/assets/formal-suit.jpg'
  },
  stats:[
    {valueAr:'+9',labelAr:'سنوات خبرة',valueEn:'9+',labelEn:'Years of experience'},
    {valueAr:'6',labelAr:'أماكن عمل',valueEn:'6',labelEn:'Workplaces'},
    {valueAr:'2026',labelAr:'نهائيات بطولة دانكن العالمية',valueEn:'2026',labelEn:'Dunkin’ Championship Finals'},
    {valueAr:'2025',labelAr:'شهادة تميّز إقليمية',valueEn:'2025',labelEn:'Regional Certificate of Excellence'}
  ],
  workplaces:[
    {nameAr:'دانكن',nameEn:"Dunkin'",roleAr:'مدير فرع',roleEn:'Store Manager',cityAr:'الرياض، السعودية',cityEn:'Riyadh, Saudi Arabia',periodAr:'سبتمبر 2024 – حتى الآن',periodEn:'Sep 2024 – Present',image:'/assets/training.jpg',descAr:'إدارة عمليات الفرع اليومية، قيادة وتدريب الفريق على خدمة الضيوف، متابعة الجودة والمخزون وتجربة العميل.',descEn:'Running daily store operations, leading and training the team on guest service, and overseeing quality, inventory and customer experience.'},
    {nameAr:'مطعم أنيس',nameEn:'Anis Restaurant',roleAr:'هيد باريستا',roleEn:'Head Barista',cityAr:'السعودية',cityEn:'Saudi Arabia',periodAr:'مايو 2022 – أغسطس 2024',periodEn:'May 2022 – Aug 2024',image:'/assets/drink-01.jpg',descAr:'قيادة قسم القهوة، تحضير المشروبات بجودة ثابتة، وتدريب الباريستا على معايير التحضير والتقديم.',descEn:'Leading the coffee section, preparing drinks to a consistent standard, and training baristas on preparation and presentation.'},
    {nameAr:'كافيه نيلوفر',nameEn:'Nilover Café',roleAr:'هيد باريستا',roleEn:'Head Barista',cityAr:'السعودية',cityEn:'Saudi Arabia',periodAr:'فبراير 2021 – مايو 2022',periodEn:'Feb 2021 – May 2022',image:'/assets/drink-02.jpg',descAr:'إشراف على تحضير القهوة والمشروبات، ضبط الجودة، ومتابعة المخزون اليومي.',descEn:'Supervising coffee and drink preparation, quality control, and daily inventory.'},
    {nameAr:'مطعم وكافيه الوطنية',nameEn:'Al Watanya Restaurant & Café',roleAr:'هيد باريستا',roleEn:'Head Barista',cityAr:'طنطا، مصر',cityEn:'Tanta, Egypt',periodAr:'أبريل 2020 – ديسمبر 2020',periodEn:'Apr 2020 – Dec 2020',image:'/assets/drink-03.jpg',descAr:'قيادة تحضير المشروبات وخدمة العملاء بمعايير جودة ثابتة.',descEn:'Leading drink preparation and customer service to consistent quality standards.'},
    {nameAr:'مطعم وكافيه الفارس',nameEn:'Al Faris Restaurant & Café',roleAr:'هيد باريستا',roleEn:'Head Barista',cityAr:'الساحل الشمالي، مصر',cityEn:'North Coast, Egypt',periodAr:'فبراير 2019 – مارس 2020',periodEn:'Feb 2019 – Mar 2020',image:'/assets/drink-04.jpg',descAr:'تحضير القهوة والمشروبات المختصة والإشراف على جودة التقديم.',descEn:'Preparing specialty coffee and drinks and supervising presentation quality.'},
    {nameAr:'الساحل الشمالي',nameEn:'North Coast',roleAr:'باريستا',roleEn:'Barista',cityAr:'مصر',cityEn:'Egypt',periodAr:'يناير 2017 – فبراير 2019',periodEn:'Jan 2017 – Feb 2019',image:'/assets/drink-05.jpg',descAr:'بداية المسار المهني في تحضير القهوة وخدمة العملاء.',descEn:'Start of his career in coffee preparation and customer service.'}
  ],
  honors:[
    {year:'2026',titleAr:'شهادة تميّز — تمثيل منطقة الرياض',titleEn:'Certificate of Excellence — Representing Riyadh Region',descAr:'نهائيات بطولة دانكن العالمية للباريستا على مستوى الدولة 2026.',descEn:"2026 Dunkin' International Barista Championship — Country Finals.",image:'/assets/cert-2026.jpg'},
    {year:'2025',titleAr:'شهادة تميّز — المنافسة الإقليمية',titleEn:'Certificate of Excellence — Regional Competition',descAr:'المنافسة الإقليمية لبطولة دانكن العالمية للباريستا 2025.',descEn:"Regional Competition of the 2025 Dunkin' International Barista Championship.",image:'/assets/cert-2025.jpg'}
  ],
  skillsAr:['تدريب الباريستا','قيادة الفريق','إدارة المخزون','تجربة العملاء','تشغيل الكافيهات','التعامل مع النقدية','ضمان الجودة','تطوير المنيو'],
  skillsEn:['Barista Training','Team Leadership','Inventory Management','Customer Experience','Café Operations','Cash Handling','Quality Assurance','Menu Development'],
  educationAr:'ليسانس حقوق — كلية الحقوق، جامعة طنطا (2016–2019) بتقدير جيد. اللغات: العربية لغة أم، الإنجليزية أساسية.',
  educationEn:'Bachelor of Laws — Faculty of Law, Tanta University (2016–2019), Good grade. Languages: Arabic (native), English (basic).',
  gallery:drinks,
  videos:[
    {src:'/assets/work-1.mp4',titleAr:'من شغلي في الفرع',titleEn:'At work in store'},
    {src:'/assets/work-2.mp4',titleAr:'تحضير المشروبات',titleEn:'Preparing drinks'},
    {src:'/assets/banner-2026.mp4',titleAr:'بطولة دانكن العالمية للباريستا — الرياض 2026',titleEn:"Dunkin' International Barista Championship — Riyadh 2026"}
  ],
  contact:{whatsapp:'966599119214',phone:'+966599119214',email:'samehkhalil06@gmail.com',facebook:'https://www.facebook.com/share/1ANVfE6Vn7/?mibextid=wwXIfr',linkedin:'',tiktok:'https://www.tiktok.com/@sameh.m.khalil',cvUrl:'/sameh-khalil-cv.pdf'}
};
