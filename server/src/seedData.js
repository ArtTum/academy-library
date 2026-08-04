import Admin from "./models/Admin.js";
import Book from "./models/Book.js";
import Comment from "./models/Comment.js";
import Language from "./models/Language.js";
import Resource from "./models/Resource.js";
import Teacher from "./models/Teacher.js";

const languageSeeds = [
  {
    name: "JavaScript",
    logo: "JS",
    color: "#e2b957",
    origin: "1995 թ․, Brendan Eich, Netscape",
    usage: "Վեբ, backend, mobile և desktop հավելվածներ",
    level: "Սկսնակ — առաջադեմ",
    description:
      "Վեբի հիմնական ծրագրավորման լեզուն, որով կարելի է կառուցել ինտերակտիվ կայքեր, սերվերներ և բազմապլատֆորմ հավելվածներ։",
  },
  {
    name: "Python",
    logo: "PY",
    color: "#668a95",
    origin: "1991 թ․, Guido van Rossum",
    usage: "Backend, տվյալագիտություն, AI և ավտոմատացում",
    level: "Սկսնակ — առաջադեմ",
    description:
      "Ընթեռնելի շարահյուսությամբ հզոր լեզու, որը լավ մեկնարկ է սկսնակների համար և լայնորեն կիրառվում է տվյալագիտության ու AI-ի ոլորտներում։",
  },
  {
    name: "C++",
    logo: "C++",
    color: "#4f6f9f",
    origin: "1985 թ․, Bjarne Stroustrup",
    usage: "Համակարգային ծրագրավորում, խաղեր և բարձր արտադրողականություն",
    level: "Միջին — առաջադեմ",
    description:
      "Բարձր արտադրողականությամբ լեզու, որն օգնում է խորությամբ հասկանալ հիշողությունը, ալգորիթմներն ու համակարգային ծրագրավորումը։",
  },
  {
    name: "Java",
    logo: "JV",
    color: "#e4674b",
    origin: "1995 թ․, James Gosling, Sun Microsystems",
    usage: "Enterprise համակարգեր, Android և backend",
    level: "Սկսնակ — առաջադեմ",
    description:
      "Կայուն և տարածված լեզու մեծ համակարգերի համար՝ ուժեղ տիպավորմամբ, հարուստ էկոհամակարգով և հստակ OOP մոտեցմամբ։",
  },
];

const teacherSeeds = [
  {
    name: "Անի Մկրտչյան",
    role: "Senior Frontend Engineer",
    workplace: "Digitain",
    experience: "8+ տարվա փորձ",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
    languages: ["JavaScript", "React", "TypeScript", "Node.js"],
    bio: "Frontend ինժեներ և մենթոր, որը բարդ գաղափարները վերածում է պարզ ու կիրառելի քայլերի։",
    about:
      "Անին աշխատել է միջազգային վեբ պրոդուկտների վրա, ղեկավարել frontend թիմեր և օգնել տասնյակ սկսնակների կառուցել իրենց առաջին իրական նախագծերը։ Նրա դասերը կենտրոնացած են մաքուր մտածողության, հասանելի UI-ի և կայուն ճարտարապետության վրա։",
    featured: true,
    projects: [
      { title: "Armenian Design System", link: "https://github.com/" },
      { title: "Open Learning Platform", link: "https://github.com/" },
    ],
  },
  {
    name: "Դավիթ Սարգսյան",
    role: "Backend & Cloud Architect",
    workplace: "Picsart",
    experience: "11+ տարվա փորձ",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    languages: ["Node.js", "Python", "MongoDB", "AWS"],
    bio: "Backend ճարտարապետ, ով սիրում է կառուցել պարզ, անվտանգ և մասշտաբավորվող համակարգեր։",
    about:
      "Դավիթը նախագծել է բարձր ծանրաբեռնվածությամբ API-ներ և ամպային ենթակառուցվածքներ։ Դասավանդելիս նա հատուկ ուշադրություն է դարձնում տվյալների մոդելավորմանը, անվտանգությանն ու թեստավորմանը։",
    featured: true,
    projects: [
      { title: "Scalable API Starter", link: "https://github.com/" },
      { title: "Node Observability Kit", link: "https://github.com/" },
    ],
  },
  {
    name: "Մարիամ Հովհաննիսյան",
    role: "Data Scientist",
    workplace: "Krisp",
    experience: "7+ տարվա փորձ",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
    languages: ["Python", "SQL", "Machine Learning", "Pandas"],
    bio: "Տվյալագետ և դասախոս՝ պրակտիկ նախագծերի ու հասկանալի բացատրությունների մեծ սիրահար։",
    about:
      "Մարիամը աշխատում է մեքենայական ուսուցման և տվյալների վերլուծության նախագծերի վրա։ Նրա ուսումնական ուղիները սկսվում են Python-ի հիմքերից և հասնում իրական dataset-ների հետ աշխատանքին։",
    featured: true,
    projects: [
      { title: "Armenian Text Classifier", link: "https://github.com/" },
      { title: "Data Stories Yerevan", link: "https://github.com/" },
    ],
  },
  {
    name: "Գոռ Պետրոսյան",
    role: "Software Engineering Lead",
    workplace: "ServiceTitan",
    experience: "12+ տարվա փորձ",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
    languages: ["Java", "C++", "Algorithms", "System Design"],
    bio: "Ինժեներական թիմերի ղեկավար՝ ամուր հիմքերի, ալգորիթմների և համակարգային մտածողության կողմնակից։",
    about:
      "Գոռը ղեկավարել է enterprise համակարգերի մշակումը և ինժեներների աճը։ Նրա մոտեցումը միավորում է տեսությունը, խնդիրների լուծումը և production փորձը։",
    featured: false,
    projects: [
      { title: "Algorithms in Armenian", link: "https://github.com/" },
    ],
  },
];

function bookSeeds(languages, teachers) {
  const language = Object.fromEntries(
    languages.map((item) => [item.name, item._id]),
  );
  const teacher = Object.fromEntries(
    teachers.map((item) => [item.name, item._id]),
  );

  return [
    {
      title: "Eloquent JavaScript",
      author: "Marijn Haverbeke",
      shortDescription:
        "Ժամանակակից JavaScript-ի խորքային, բայց հասանելի ուղեցույց՝ գործնական նախագծերով։",
      description:
        "Գիրքը սկսվում է JavaScript-ի լեզվական հիմքերից և քայլ առ քայլ հասնում է ֆունկցիոնալ ծրագրավորման, օբյեկտների, browser API-ների և Node.js-ի թեմաներին։\nՅուրաքանչյուր բաժին ունի վարժություններ ու փոքր նախագծեր, որոնք օգնում են գիտելիքը վերածել իրական հմտության։",
      language: language.JavaScript,
      teacher: teacher["Անի Մկրտչյան"],
      level: "Միջին",
      image: "https://covers.openlibrary.org/b/isbn/9781593279509-L.jpg",
      downloadLink: "https://eloquentjavascript.net/",
      chapters: [
        "Արժեքներ, տիպեր և օպերատորներ",
        "Ֆունկցիաներ և տվյալների կառուցվածքներ",
        "Օբյեկտներ և պրոտոտիպներ",
        "Browser և Node.js",
      ],
      ratings: [5, 5, 4, 5, 4],
      rating: 4.6,
      featured: true,
    },
    {
      title: "You Don't Know JS Yet",
      author: "Kyle Simpson",
      shortDescription:
        "JavaScript-ի ամենակարևոր մեխանիզմների խորքային շարքը՝ scope-ից մինչև async։",
      description:
        "Այս շարքը բացատրում է JavaScript-ի այն հատվածները, որոնք հաճախ օգտագործվում են առանց ամբողջությամբ հասկանալու։\nՀարմար է նրանց համար, ովքեր արդեն գրել են JavaScript և ուզում են կայունացնել հիմքերը։",
      language: language.JavaScript,
      teacher: teacher["Անի Մկրտչյան"],
      level: "Առաջադեմ",
      image: "https://covers.openlibrary.org/b/isbn/9781098124045-L.jpg",
      downloadLink: "https://github.com/getify/You-Dont-Know-JS",
      chapters: [
        "Scope և closures",
        "Objects և classes",
        "Types և coercion",
        "Async patterns",
      ],
      ratings: [5, 4, 5, 5],
      rating: 4.8,
      featured: true,
    },
    {
      title: "Python Crash Course",
      author: "Eric Matthes",
      shortDescription:
        "Արագ և գործնական մուտք Python՝ երեք ամբողջական նախագծով։",
      description:
        "Սովորիր Python-ի շարահյուսությունը, տվյալների կառուցվածքները, ֆունկցիաներն ու class-երը՝ պարզ օրինակներով։\nԵրկրորդ հատվածում կառուցվում են խաղ, տվյալների visualization և web հավելված։",
      language: language.Python,
      teacher: teacher["Մարիամ Հովհաննիսյան"],
      level: "Սկսնակ",
      image: "https://covers.openlibrary.org/b/isbn/9781718502703-L.jpg",
      downloadLink: "https://ehmatthes.github.io/pcc_3e/",
      chapters: [
        "Python-ի հիմքերը",
        "Ֆունկցիաներ և class-եր",
        "Տվյալների visualization",
        "Web նախագիծ",
      ],
      ratings: [5, 5, 5, 4, 5, 5],
      rating: 4.8,
      featured: true,
    },
    {
      title: "Automate the Boring Stuff with Python",
      author: "Al Sweigart",
      shortDescription:
        "Սովորիր Python՝ ավտոմատացնելով ամենօրյա իրական աշխատանքները։",
      description:
        "Գործնական գիրք ֆայլերի, spreadsheet-ների, PDF-ների, email-ի և web տվյալների հետ աշխատանքը ավտոմատացնելու մասին։\nԼավ ընտրություն է սկսնակների համար, ովքեր ուզում են արագ տեսնել Python-ի օգտակարությունը։",
      language: language.Python,
      teacher: teacher["Դավիթ Սարգսյան"],
      level: "Սկսնակ",
      image: "https://covers.openlibrary.org/b/isbn/9781593279929-L.jpg",
      downloadLink: "https://automatetheboringstuff.com/",
      chapters: [
        "Python-ի հիմքեր",
        "Ֆայլերի կազմակերպում",
        "Web scraping",
        "Spreadsheet և PDF",
      ],
      ratings: [5, 4, 4, 5],
      rating: 4.5,
      featured: false,
    },
    {
      title: "A Tour of C++",
      author: "Bjarne Stroustrup",
      shortDescription:
        "Ժամանակակից C++-ի համառոտ, հեղինակային ուղեցույց՝ փորձառու ծրագրավորողների համար։",
      description:
        "Լեզվի ստեղծողի կողմից գրված ուղեցույցը ներկայացնում է ժամանակակից C++-ի հիմնական կառուցվածքները, abstraction-ը և standard library-ն։\nՀարմար է այլ լեզվից C++ անցնող ծրագրավորողների համար։",
      language: language["C++"],
      teacher: teacher["Գոռ Պետրոսյան"],
      level: "Միջին",
      image: "https://covers.openlibrary.org/b/isbn/9780136816485-L.jpg",
      downloadLink: "https://www.stroustrup.com/tour3.html",
      chapters: [
        "Լեզվի հիմքերը",
        "Abstraction մեխանիզմներ",
        "Containers և algorithms",
        "Concurrency",
      ],
      ratings: [4, 5, 4],
      rating: 4.3,
      featured: true,
    },
    {
      title: "Effective Modern C++",
      author: "Scott Meyers",
      shortDescription:
        "42 կոնկրետ խորհուրդ՝ անվտանգ և արդյունավետ modern C++ գրելու համար։",
      description:
        "Գիրքը բացատրում է type deduction-ը, smart pointer-ները, move semantics-ը, lambdas-ը և concurrency-ն՝ սխալներից խուսափելու կոնկրետ մոտեցումներով։",
      language: language["C++"],
      teacher: teacher["Գոռ Պետրոսյան"],
      level: "Առաջադեմ",
      image: "https://covers.openlibrary.org/b/isbn/9781491903995-L.jpg",
      downloadLink: "https://www.oreilly.com/library/view/effective-modern-c/9781491908419/",
      chapters: [
        "Type deduction",
        "Smart pointers",
        "Move semantics",
        "Concurrency API",
      ],
      ratings: [5, 5, 4, 5],
      rating: 4.8,
      featured: false,
    },
    {
      title: "Effective Java",
      author: "Joshua Bloch",
      shortDescription:
        "Java-ի լավագույն պրակտիկաների դասական ժողովածու՝ ամուր API-ներ կառուցելու համար։",
      description:
        "Հստակ խորհուրդներ object creation-ի, generics-ի, lambdas-ի, exceptions-ի և concurrency-ի մասին։\nՅուրաքանչյուր թեմա ներկայացված է կարճ, կիրառելի կանոնի ձևով։",
      language: language.Java,
      teacher: teacher["Գոռ Պետրոսյան"],
      level: "Միջին",
      image: "https://covers.openlibrary.org/b/isbn/9780134685991-L.jpg",
      downloadLink: "https://www.pearson.com/en-us/subject-catalog/p/effective-java/P200000000294",
      chapters: [
        "Creating and destroying objects",
        "Classes և interfaces",
        "Generics և lambdas",
        "Concurrency",
      ],
      ratings: [5, 5, 4, 5, 5],
      rating: 4.8,
      featured: true,
    },
    {
      title: "Head First Java",
      author: "Kathy Sierra, Bert Bates",
      shortDescription:
        "Տեսողական և ընկերական ճանապարհ դեպի Java և օբյեկտային ծրագրավորում։",
      description:
        "Հարուստ նկարազարդումներով և վարժություններով այս գիրքը Java-ի հիմքերը բացատրում է ակտիվ ուսուցման մեթոդով։\nՀարմար է սկսնակների և ինքնուրույն սովորողների համար։",
      language: language.Java,
      teacher: teacher["Գոռ Պետրոսյան"],
      level: "Սկսնակ",
      image: "https://covers.openlibrary.org/b/isbn/9781491910771-L.jpg",
      downloadLink: "https://www.oreilly.com/library/view/head-first-java/9781492091646/",
      chapters: [
        "Java-ի ներածություն",
        "Օբյեկտներ և class-եր",
        "Collections",
        "Threads և networking",
      ],
      ratings: [4, 5, 4, 4],
      rating: 4.3,
      featured: false,
    },
  ];
}

export async function seedDatabase({
  reset = true,
  adminEmail = process.env.ADMIN_EMAIL || "admin@codeshelf.am",
  adminPassword = process.env.ADMIN_PASSWORD || "Admin123!",
} = {}) {
  if (reset) {
    await Promise.all([
      Admin.deleteMany(),
      Book.deleteMany(),
      Comment.deleteMany(),
      Language.deleteMany(),
      Resource.deleteMany(),
      Teacher.deleteMany(),
    ]);
  }

  const languages = await Language.insertMany(languageSeeds);
  const teachers = await Teacher.insertMany(teacherSeeds);
  const books = await Book.insertMany(bookSeeds(languages, teachers));
  const languageMap = Object.fromEntries(
    languages.map((item) => [item.name, item._id]),
  );

  await Resource.insertMany([
    {
      title: "MDN JavaScript Guide",
      description: "Համապարփակ և վստահելի JavaScript փաստաթուղթ։",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      type: "documentation",
      language: languageMap.JavaScript,
    },
    {
      title: "Python պաշտոնական ուղեցույց",
      description: "Python-ի հիմնական հասկացությունների պաշտոնական ձեռնարկ։",
      link: "https://docs.python.org/3/tutorial/",
      type: "documentation",
      language: languageMap.Python,
    },
    {
      title: "Java Learning Path",
      description: "Java-ի պաշտոնական ուսումնական նյութերի հավաքածու։",
      link: "https://dev.java/learn/",
      type: "article",
      language: languageMap.Java,
    },
  ]);

  await Comment.insertMany([
    {
      bookId: books[0]._id,
      author: "Նարեկ",
      text: "Շատ լավ կառուցվածք ունի։ Հատկապես վարժություններն օգնեցին ամրապնդել թեմաները։",
    },
    {
      bookId: books[0]._id,
      author: "Լիլիթ",
      text: "Սկզբում մի փոքր բարդ էր, բայց երկրորդ ընթերցմամբ շատ բան պարզ դարձավ։",
    },
    {
      bookId: books[2]._id,
      author: "Արմեն",
      text: "Իդեալական առաջին գիրքն էր Python սկսելու համար։ Նախագծերը շատ մոտիվացնող են։",
    },
  ]);

  const admin = await Admin.create({
    email: adminEmail,
    password: adminPassword,
    role: "superadmin",
  });

  return {
    admin: { email: admin.email, password: adminPassword },
    counts: {
      languages: languages.length,
      teachers: teachers.length,
      books: books.length,
    },
  };
}
