// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-people",
          title: "People",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/News/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-links",
          title: "Links",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/links/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-prof-pavlos-kollias-amp-dr-katia-lamer-pre-launch-lab-visit",
          title: 'Prof. Pavlos Kollias &amp;amp; Dr. Katia Lamer — Pre-launch lab visit ✨',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20251208/";
            },},{id: "news-day-one-of-the-lab-officially-launched-and-first-members-all-together",
          title: 'Day one of the lab — officially launched and first members all together!...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260105/";
            },},{id: "news-field-week-in-winter-snow-hyeonsik-and-seri-joined-in-️",
          title: 'Field week in winter snow - HyeonSik and Seri joined in ❄️🎈',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260114/";
            },},{id: "news-hyeonsik-received-the-kms-president-s-award-outstanding-ug-graduate",
          title: 'HyeonSik received the KMS President’s Award (Outstanding UG Graduate)! 🏆',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260304/";
            },},{id: "news-icmcs-xvii-and-ccu-visit-in-taiwan",
          title: 'ICMCS XVII and CCU visit in Taiwan 🇹🇼',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260420/";
            },},{id: "news-welcome-haeun-and-seeun-to-the-lab",
          title: 'Welcome Haeun and Seeun to the lab! 🎉',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260514/";
            },},{id: "news-yujin-joins-us-as-our-7th-member",
          title: 'Yujin joins us as our 7th member! 🎉',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260729/";
            },},{id: "news-three-weeks-of-summer-storms-our-group-joined-the-kpop-ms-2026-field-campaign-️",
          title: 'Three weeks of summer storms - our group joined the KPOP-MS 2026 field...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260820/";
            },},{id: "news-erad-2026-in-belgrade-serbia",
          title: 'ERAD 2026 in Belgrade, Serbia 🇷🇸📡',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20260828/";
            },},{id: "news-seokhyun-and-seeun-named-to-the-dean-39-s-list",
          title: 'Seokhyun and Seeun named to the Dean&amp;#39;s List! 🏅',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20261007/";
            },},{id: "news-our-first-conference-all-together-2026-kms-autumn-meeting",
          title: 'Our first conference all together - 2026 KMS Autumn Meeting 🍂',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20261016/";
            },},{id: "news-excellence-award-at-the-2026-basic-science-undergraduate-research-conference",
          title: 'Excellence Award at the 2026 Basic Science Undergraduate Research Conference 🏆',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/20261209/";
            },},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
