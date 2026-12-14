// Generated from the CMS's src/payload-types.ts by `npm run generate` (scripts/generate.mjs keeps
// only the types the sites read). Don't edit: change the Payload config, run `npm run generate`
// in the repo root, then here.

/**
 * Each site and its settings: header, footer and the words every page shares. Its pages are under Pages.
 */
export interface Site {
  id: number;
  /**
   * How the site switcher and lists name it, such as Portfolio.
   */
  label: string;
  /**
   * The site's name, in its header and page titles.
   */
  name: string;
  /**
   * The general blocks are always there. Add a set only if the site's front end draws it.
   */
  blockSets?: ("user-directory" | "shop")[] | null;
  /**
   * Its front end reads the site's pages with this id. Set once.
   */
  slug: string;
  /**
   * Empty for the main domain itself.
   */
  subdomain?: string | null;
  /**
   * Where this site is published: its subdomain on this environment's domain.
   */
  address?: string | null;
  /**
   * The default meta description and the link preview's text.
   */
  headline: string;
  /**
   * Optional: on the link preview image.
   */
  role?: string | null;
  /**
   * Optional: for contact links.
   */
  email?: string | null;
  /**
   * Optional: the source code's home.
   */
  githubUrl?: string | null;
  header?: {
    nav?:
      | {
          label: string;
          /**
           * Shown in the phone menu.
           */
          icon?:
            | (
                | "Activity"
                | "ArrowDown"
                | "ArrowRight"
                | "ArrowUpRight"
                | "BellRing"
                | "Blocks"
                | "BookOpen"
                | "Braces"
                | "Code"
                | "Compass"
                | "Container"
                | "Database"
                | "Download"
                | "Eye"
                | "FileBraces"
                | "FileCode"
                | "Filter"
                | "FingerprintPattern"
                | "FlaskConical"
                | "FolderGit2"
                | "FolderKanban"
                | "Forward"
                | "Gauge"
                | "GitBranch"
                | "GitPullRequest"
                | "Globe"
                | "Inbox"
                | "KeyRound"
                | "Laptop"
                | "Link2"
                | "ListChecks"
                | "LockKeyhole"
                | "LogIn"
                | "LogOut"
                | "Mail"
                | "MailCheck"
                | "MessagesSquare"
                | "MoonStar"
                | "Palette"
                | "PenTool"
                | "Repeat"
                | "Rocket"
                | "ScrollText"
                | "Search"
                | "Send"
                | "Server"
                | "ShieldCheck"
                | "Split"
                | "Ticket"
                | "UserCheck"
                | "UserPlus"
                | "UserRoundCheck"
                | "Users"
                | "Workflow"
                | "Wrench"
                | "Zap"
              )
            | null;
          link: {
            type:
              | "page"
              | "url"
              | "email"
              | "project"
              | "requestAccess"
              | "apiSpec"
              | "status"
              | "mainSite";
            newTab?: boolean | null;
            page?: (number | null) | Page;
            url?: string | null;
            project?: (number | null) | Project;
            projectTarget?: ("default" | "app" | "docs" | "source") | null;
            /**
             * The app ticked on the Request access page. Empty: this site.
             */
            requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
            /**
             * An id on that page, such as flow-title, added after #.
             */
            anchor?: string | null;
            /**
             * A file name: the browser downloads the file instead of opening it.
             */
            download?: string | null;
          };
          /**
           * Left out of the phone menu.
           */
          wideOnly?: boolean | null;
          id?: string | null;
        }[]
      | null;
    /**
     * Leave empty for the shared header's defaults.
     */
    labels?: {
      signIn?: string | null;
      signOut?: string | null;
      account?: string | null;
      theme?: string | null;
    };
  };
  footer: {
    tagline: string;
    /**
     * Optional: "© <owner>" in place of the site name.
     */
    owner?: string | null;
    groups?:
      | {
          title: string;
          links?:
            | {
                label: string;
                icon?:
                  | (
                      | "Activity"
                      | "ArrowDown"
                      | "ArrowRight"
                      | "ArrowUpRight"
                      | "BellRing"
                      | "Blocks"
                      | "BookOpen"
                      | "Braces"
                      | "Code"
                      | "Compass"
                      | "Container"
                      | "Database"
                      | "Download"
                      | "Eye"
                      | "FileBraces"
                      | "FileCode"
                      | "Filter"
                      | "FingerprintPattern"
                      | "FlaskConical"
                      | "FolderGit2"
                      | "FolderKanban"
                      | "Forward"
                      | "Gauge"
                      | "GitBranch"
                      | "GitPullRequest"
                      | "Globe"
                      | "Inbox"
                      | "KeyRound"
                      | "Laptop"
                      | "Link2"
                      | "ListChecks"
                      | "LockKeyhole"
                      | "LogIn"
                      | "LogOut"
                      | "Mail"
                      | "MailCheck"
                      | "MessagesSquare"
                      | "MoonStar"
                      | "Palette"
                      | "PenTool"
                      | "Repeat"
                      | "Rocket"
                      | "ScrollText"
                      | "Search"
                      | "Send"
                      | "Server"
                      | "ShieldCheck"
                      | "Split"
                      | "Ticket"
                      | "UserCheck"
                      | "UserPlus"
                      | "UserRoundCheck"
                      | "Users"
                      | "Workflow"
                      | "Wrench"
                      | "Zap"
                    )
                  | null;
                link: {
                  type:
                    | "page"
                    | "url"
                    | "email"
                    | "project"
                    | "requestAccess"
                    | "apiSpec"
                    | "status"
                    | "mainSite";
                  newTab?: boolean | null;
                  page?: (number | null) | Page;
                  url?: string | null;
                  project?: (number | null) | Project;
                  projectTarget?: ("default" | "app" | "docs" | "source") | null;
                  /**
                   * The app ticked on the Request access page. Empty: this site.
                   */
                  requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
                  /**
                   * An id on that page, such as flow-title, added after #.
                   */
                  anchor?: string | null;
                  /**
                   * A file name: the browser downloads the file instead of opening it.
                   */
                  download?: string | null;
                };
                id?: string | null;
              }[]
            | null;
          id?: string | null;
        }[]
      | null;
    legal?:
      | {
          label: string;
          link: {
            type:
              | "page"
              | "url"
              | "email"
              | "project"
              | "requestAccess"
              | "apiSpec"
              | "status"
              | "mainSite";
            newTab?: boolean | null;
            page?: (number | null) | Page;
            url?: string | null;
            project?: (number | null) | Project;
            projectTarget?: ("default" | "app" | "docs" | "source") | null;
            /**
             * The app ticked on the Request access page. Empty: this site.
             */
            requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
            /**
             * An id on that page, such as flow-title, added after #.
             */
            anchor?: string | null;
            /**
             * A file name: the browser downloads the file instead of opening it.
             */
            download?: string | null;
          };
          id?: string | null;
        }[]
      | null;
  };
  interface: {
    header: {
      /**
       * The phone menu button.
       */
      menu: string;
      /**
       * The header's links, read out.
       */
      nav: string;
      /**
       * Read out after links that open another site.
       */
      newTab: string;
      light: string;
      system: string;
      dark: string;
    };
    footer: {
      /**
       * The footer's links, read out.
       */
      nav: string;
      newTab: string;
      /**
       * After “© <year> <owner>.”
       */
      rights: string;
    };
    cookies: {
      title: string;
      body: string;
      dismiss: string;
      /**
       * The link to the privacy notice's cookies section.
       */
      details: string;
      /**
       * The notice's name, read out.
       */
      region: string;
    };
  };
  directory?: {
    /**
     * Where the “email me” links go.
     */
    contactEmail?: string | null;
    contactSubject: string;
    /**
     * Two-letter codes, in order.
     */
    commonCountries?: string[] | null;
    form: {
      addTitle: string;
      editTitle: string;
      addIntro: string;
      editIntro: string;
      /**
       * For people who can't save.
       */
      tryItOut: string;
      close: string;
      optional: string;
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      age: string;
      agePlaceholder: string;
      country: string;
      selectCountry: string;
      commonCountries: string;
      allCountries: string;
      city: string;
      cityPlaceholder: string;
      jobTitle: string;
      jobTitlePlaceholder: string;
      interests: string;
      interestsCount: string;
      bio: string;
      bioPlaceholder: string;
      cancel: string;
      save: string;
      saving: string;
      add: string;
      adding: string;
      saved: string;
      added: string;
    };
    delete: {
      title: string;
      /**
       * {name} is shown in bold.
       */
      body: string;
      confirm: string;
      busy: string;
      cancel: string;
      deleted: string;
      failed: string;
      /**
       * Under the refusal, for people who can't delete.
       */
      refused: string;
      emailForAccess: string;
    };
    refusals: {
      signInRequired: string;
      editAccessRequired: string;
      notFound: string;
      fixFields: string;
      emailTaken: string;
      emailTakenField: string;
    };
    access: {
      visitorRefused: string;
      memberRefused: string;
      requestAccess: string;
      requestEditAccess: string;
      emailForAccess: string;
      signIn: string;
      /**
       * The banner's first sentence, in bold.
       */
      visitorLead: string;
      visitorBody: string;
      /**
       * {request} and {email} become links.
       */
      visitorWithRequest: string;
      /**
       * When request access isn't set up.
       */
      visitorWithoutRequest: string;
      /**
       * The {email} link's text.
       */
      emailMe: string;
      memberLead: string;
      memberBody: string;
      /**
       * {request} becomes the Request edit access link.
       */
      memberRequest: string;
      /**
       * {refresh} becomes the link below.
       */
      memberRefresh: string;
      refreshLink: string;
    };
    requestSent: {
      title: string;
      body: string;
      button: string;
    };
    errorPage: {
      title: string;
      body: string;
      retry: string;
    };
  };
  shop?: {
    banner: {
      text: string;
    };
    header: {
      /**
       * {count} is the number of items.
       */
      cartCount: string;
    };
    sort: {
      label: string;
      /**
       * The menu's name for screen readers.
       */
      menu: string;
      featured: string;
      newest: string;
      priceAsc: string;
      priceDesc: string;
      title: string;
    };
    price: {
      /**
       * Before the lowest price when variants differ.
       */
      from: string;
      /**
       * Read out before a sale's old price.
       */
      was: string;
      /**
       * The tag on a sold-out product's card.
       */
      soldOut: string;
    };
    badges: {
      new: string;
      bestseller: string;
      limited: string;
      save: string;
      /**
       * Beside the colour swatches on product cards.
       */
      colours: string;
      /**
       * On a product card when 5 or fewer are left.
       */
      lowStock: string;
    };
    cartMessages: {
      added: string;
      pickOption: string;
      failed: string;
    };
    errorPage: {
      eyebrow: string;
      title: string;
      body: string;
      retry: string;
    };
  };
  preview: {
    label: string;
    exit: string;
  };
  notFound: {
    eyebrow?: string | null;
    title: string;
    back: string;
    body?: string | null;
  };
  updatedAt: string;
  createdAt: string;
}

/**
 * The pages of the site picked at the top of the menu, each built from blocks. Published changes show on the site within a minute.
 */
export interface Page {
  id: number;
  site?: (number | null) | Site;
  /**
   * The page's name: its heading in a page header block (unless that sets its own), and its title in lists.
   */
  title: string;
  /**
   * The page from top to bottom. Open Live Preview (the eye) to see it beside you as you edit.
   */
  layout?:
    | (
        | PageHeaderBlock
        | LegalHeaderBlock
        | ContentBlock
        | ImageBlock
        | ImageTextBlock
        | ColumnsBlock
        | TextSectionBlock
        | ButtonsBlock
        | CardGridBlock
        | TimelineBlock
        | CallToActionBlock
        | HomeHeroBlock
        | PageCardsBlock
        | LinkCardsBlock
        | PageTeaserBlock
        | ProjectsGridBlock
        | PlatformTeaserBlock
        | PlatformMapBlock
        | StackBlock
        | FlowsBlock
        | AccessTableBlock
        | AddressCardsBlock
        | EmailSendersBlock
        | ThemeDemoBlock
        | ApiReferenceBlock
        | DirectoryHeroBlock
        | UserDirectoryBlock
        | UserProfileBlock
        | ShopHeroBlock
        | ShopProductsBlock
        | ShopCollectionsBlock
        | ShopCollectionBlock
        | ShopProductBlock
        | ShopSearchBlock
        | ShopCartBlock
      )[]
    | null;
  /**
   * In breadcrumbs and on cards.
   */
  navLabel: string;
  /**
   * On cards linking here.
   */
  icon?:
    | (
        | "Activity"
        | "ArrowDown"
        | "ArrowRight"
        | "ArrowUpRight"
        | "BellRing"
        | "Blocks"
        | "BookOpen"
        | "Braces"
        | "Code"
        | "Compass"
        | "Container"
        | "Database"
        | "Download"
        | "Eye"
        | "FileBraces"
        | "FileCode"
        | "Filter"
        | "FingerprintPattern"
        | "FlaskConical"
        | "FolderGit2"
        | "FolderKanban"
        | "Forward"
        | "Gauge"
        | "GitBranch"
        | "GitPullRequest"
        | "Globe"
        | "Inbox"
        | "KeyRound"
        | "Laptop"
        | "Link2"
        | "ListChecks"
        | "LockKeyhole"
        | "LogIn"
        | "LogOut"
        | "Mail"
        | "MailCheck"
        | "MessagesSquare"
        | "MoonStar"
        | "Palette"
        | "PenTool"
        | "Repeat"
        | "Rocket"
        | "ScrollText"
        | "Search"
        | "Send"
        | "Server"
        | "ShieldCheck"
        | "Split"
        | "Ticket"
        | "UserCheck"
        | "UserPlus"
        | "UserRoundCheck"
        | "Users"
        | "Workflow"
        | "Wrench"
        | "Zap"
      )
    | null;
  /**
   * Only when cards should name it differently from the short name.
   */
  cardLabel?: string | null;
  /**
   * The text on cards linking here.
   */
  summary?: string | null;
  /**
   * The page's address on its site, such as /skills. [id] matches any value: /users/[id] is every user's profile.
   */
  path: string;
  /**
   * Blocks such as the stack always span the full width.
   */
  width: "wide" | "narrow" | "full";
  backdrop?: ("none" | "dotGrid") | null;
  inSitemap?: boolean | null;
  breadcrumbs?:
    | {
        doc?: (number | null) | Page;
        url?: string | null;
        label?: string | null;
        id?: string | null;
      }[]
    | null;
  parent?: (number | null) | Page;
  meta?: {
    /**
     * Without the site name: the site adds "· TheBensage". Leave empty on a homepage.
     */
    title?: string | null;
    description?: string | null;
  };
  updatedAt: string;
  createdAt: string;
  _status?: ("draft" | "published") | null;
}

export interface PageHeaderBlock {
  eyebrow?: string | null;
  /**
   * Leave empty to use the page's title.
   */
  heading?: string | null;
  intro: string;
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  breadcrumbs?: boolean | null;
  breadcrumbsLabel?: string | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "pageHeader";
}

/**
 * Listed on the main site's homepage, in this order. Drag rows to reorder.
 */
export interface Project {
  id: number;
  _order?: string | null;
  title: string;
  description: string;
  tags?: string[] | null;
  /**
   * Each environment sets its own address, so it isn't typed here.
   */
  address:
    | "USER_DIRECTORY_URL"
    | "API_URL"
    | "STORYBOOK_URL"
    | "CMS_PUBLIC_URL"
    | "SHOP_URL"
    | "SALESFORCE_URL";
  /**
   * Used when the variable isn't set, e.g. npm run dev.
   */
  fallbackUrl: string;
  /**
   * Leave empty for the default (Open the app).
   */
  cta?: string | null;
  source: string;
  /**
   * If set, the card and the footer open this page instead of the live app.
   */
  page?: (number | null) | Page;
  updatedAt: string;
  createdAt: string;
}

export interface LegalHeaderBlock {
  updatedLabel: string;
  /**
   * Change it whenever the text changes.
   */
  updated: string;
  /**
   * Leave empty to use the page's title.
   */
  heading?: string | null;
  intro: string;
  id?: string | null;
  blockName?: string | null;
  blockType: "legalHeader";
}

export interface ContentBlock {
  eyebrow?: string | null;
  heading?: string | null;
  body: {
    root: {
      type: string;
      children: {
        type: any;
        version: number;
        [k: string]: unknown;
      }[];
      direction: ("ltr" | "rtl") | null;
      format: "left" | "start" | "center" | "right" | "end" | "justify" | "";
      indent: number;
      version: number;
    };
    [k: string]: unknown;
  };
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  /**
   * Optional: links here as #id.
   */
  anchor?: string | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "content";
}

export interface ImageBlock {
  image: number | Media;
  caption?: string | null;
  size?: ("column" | "small") | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "image";
}

/**
 * Images for the pages. Upload here, or straight from an image block.
 */
export interface Media {
  id: number;
  /**
   * What the image shows, for screen readers. Describe it in a sentence.
   */
  alt: string;
  updatedAt: string;
  createdAt: string;
  url?: string | null;
  thumbnailURL?: string | null;
  filename?: string | null;
  mimeType?: string | null;
  filesize?: number | null;
  width?: number | null;
  height?: number | null;
}

export interface ImageTextBlock {
  image: number | Media;
  imageSide?: ("left" | "right") | null;
  eyebrow?: string | null;
  heading?: string | null;
  body: {
    root: {
      type: string;
      children: {
        type: any;
        version: number;
        [k: string]: unknown;
      }[];
      direction: ("ltr" | "rtl") | null;
      format: "left" | "start" | "center" | "right" | "end" | "justify" | "";
      indent: number;
      version: number;
    };
    [k: string]: unknown;
  };
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  /**
   * Optional: links here as #id.
   */
  anchor?: string | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "imageText";
}

export interface ColumnsBlock {
  title?: string | null;
  intro?: string | null;
  columns: {
    heading?: string | null;
    body: {
      root: {
        type: string;
        children: {
          type: any;
          version: number;
          [k: string]: unknown;
        }[];
        direction: ("ltr" | "rtl") | null;
        format: "left" | "start" | "center" | "right" | "end" | "justify" | "";
        indent: number;
        version: number;
      };
      [k: string]: unknown;
    };
    id?: string | null;
  }[];
  /**
   * Optional: links here as #id.
   */
  anchor?: string | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "columns";
}

export interface TextSectionBlock {
  heading: string;
  /**
   * Optional: makes the section linkable, such as #cookies.
   */
  anchor?: string | null;
  /**
   * Paragraphs, bullet lists, bold, inline code (for cookie names) and https links.
   */
  body: {
    root: {
      type: string;
      children: {
        type: any;
        version: number;
        [k: string]: unknown;
      }[];
      direction: ("ltr" | "rtl") | null;
      format: "left" | "start" | "center" | "right" | "end" | "justify" | "";
      indent: number;
      version: number;
    };
    [k: string]: unknown;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "textSection";
}

export interface ButtonsBlock {
  actions: {
    label: string;
    style?: ("primary" | "secondary" | "accent" | "ghost") | null;
    size?: ("default" | "sm" | "lg") | null;
    icon?:
      | (
          | "Activity"
          | "ArrowDown"
          | "ArrowRight"
          | "ArrowUpRight"
          | "BellRing"
          | "Blocks"
          | "BookOpen"
          | "Braces"
          | "Code"
          | "Compass"
          | "Container"
          | "Database"
          | "Download"
          | "Eye"
          | "FileBraces"
          | "FileCode"
          | "Filter"
          | "FingerprintPattern"
          | "FlaskConical"
          | "FolderGit2"
          | "FolderKanban"
          | "Forward"
          | "Gauge"
          | "GitBranch"
          | "GitPullRequest"
          | "Globe"
          | "Inbox"
          | "KeyRound"
          | "Laptop"
          | "Link2"
          | "ListChecks"
          | "LockKeyhole"
          | "LogIn"
          | "LogOut"
          | "Mail"
          | "MailCheck"
          | "MessagesSquare"
          | "MoonStar"
          | "Palette"
          | "PenTool"
          | "Repeat"
          | "Rocket"
          | "ScrollText"
          | "Search"
          | "Send"
          | "Server"
          | "ShieldCheck"
          | "Split"
          | "Ticket"
          | "UserCheck"
          | "UserPlus"
          | "UserRoundCheck"
          | "Users"
          | "Workflow"
          | "Wrench"
          | "Zap"
        )
      | null;
    iconPosition?: ("start" | "end") | null;
    link: {
      type:
        "page" | "url" | "email" | "project" | "requestAccess" | "apiSpec" | "status" | "mainSite";
      newTab?: boolean | null;
      page?: (number | null) | Page;
      url?: string | null;
      project?: (number | null) | Project;
      projectTarget?: ("default" | "app" | "docs" | "source") | null;
      /**
       * The app ticked on the Request access page. Empty: this site.
       */
      requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
      /**
       * An id on that page, such as flow-title, added after #.
       */
      anchor?: string | null;
      /**
       * A file name: the browser downloads the file instead of opening it.
       */
      download?: string | null;
    };
    id?: string | null;
  }[];
  align?: ("start" | "center") | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "buttons";
}

export interface CardGridBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  intro?: string | null;
  columns?: ("2" | "3") | null;
  /**
   * Read out before each card's tags.
   */
  tagsLabel?: string | null;
  items?:
    | {
        /**
         * A Lucide icon (lucide.dev/icons).
         */
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        title: string;
        description: string;
        tags?: string[] | null;
        id?: string | null;
      }[]
    | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "cardGrid";
}

export interface TimelineBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  intro?: string | null;
  steps: {
    icon?:
      | (
          | "Activity"
          | "ArrowDown"
          | "ArrowRight"
          | "ArrowUpRight"
          | "BellRing"
          | "Blocks"
          | "BookOpen"
          | "Braces"
          | "Code"
          | "Compass"
          | "Container"
          | "Database"
          | "Download"
          | "Eye"
          | "FileBraces"
          | "FileCode"
          | "Filter"
          | "FingerprintPattern"
          | "FlaskConical"
          | "FolderGit2"
          | "FolderKanban"
          | "Forward"
          | "Gauge"
          | "GitBranch"
          | "GitPullRequest"
          | "Globe"
          | "Inbox"
          | "KeyRound"
          | "Laptop"
          | "Link2"
          | "ListChecks"
          | "LockKeyhole"
          | "LogIn"
          | "LogOut"
          | "Mail"
          | "MailCheck"
          | "MessagesSquare"
          | "MoonStar"
          | "Palette"
          | "PenTool"
          | "Repeat"
          | "Rocket"
          | "ScrollText"
          | "Search"
          | "Send"
          | "Server"
          | "ShieldCheck"
          | "Split"
          | "Ticket"
          | "UserCheck"
          | "UserPlus"
          | "UserRoundCheck"
          | "Users"
          | "Workflow"
          | "Wrench"
          | "Zap"
        )
      | null;
    /**
     * Who does this step, such as You or Me.
     */
    actor?: string | null;
    title: string;
    description: string;
    id?: string | null;
  }[];
  showCount?: boolean | null;
  aside?: ("none" | "note" | "tryAccess") | null;
  note?: {
    title?: string | null;
    body?: string | null;
  };
  tryAccess?: {
    title?: string | null;
    /**
     * For visitors.
     */
    body?: string | null;
    /**
     * For signed-in people.
     */
    signedIn?: string | null;
    requestAccess?: string | null;
    signIn?: string | null;
  };
  tags?: string[] | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "timeline";
}

export interface CallToActionBlock {
  title: string;
  body?: string | null;
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "callToAction";
}

export interface HomeHeroBlock {
  /**
   * The line above the headline.
   */
  role: string;
  headline: string;
  /**
   * Part of the headline, drawn in the brand gradient.
   */
  highlight?: string | null;
  intro: string;
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "homeHero";
}

export interface PageCardsBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  intro?: string | null;
  /**
   * Shown as cards with each page's card label, summary and icon (its Card tab).
   */
  pages: (number | Page)[];
  readMore: string;
  id?: string | null;
  blockName?: string | null;
  blockType: "pageCards";
}

export interface LinkCardsBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  intro?: string | null;
  items: {
    title: string;
    body: string;
    linkLabel: string;
    link: {
      type:
        "page" | "url" | "email" | "project" | "requestAccess" | "apiSpec" | "status" | "mainSite";
      newTab?: boolean | null;
      page?: (number | null) | Page;
      url?: string | null;
      project?: (number | null) | Project;
      projectTarget?: ("default" | "app" | "docs" | "source") | null;
      /**
       * The app ticked on the Request access page. Empty: this site.
       */
      requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
      /**
       * An id on that page, such as flow-title, added after #.
       */
      anchor?: string | null;
      /**
       * A file name: the browser downloads the file instead of opening it.
       */
      download?: string | null;
    };
    id?: string | null;
  }[];
  id?: string | null;
  blockName?: string | null;
  blockType: "linkCards";
}

export interface PageTeaserBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  eyebrow?: string | null;
  title: string;
  intro?: string | null;
  /**
   * Shows the icons and titles of this page's first card grid.
   */
  page: number | Page;
  linkLabel: string;
  id?: string | null;
  blockName?: string | null;
  blockType: "pageTeaser";
}

export interface ProjectsGridBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  eyebrow?: string | null;
  title: string;
  comingNext: {
    title: string;
    items?:
      | {
          name: string;
          detail: string;
          id?: string | null;
        }[]
      | null;
  };
  labels: {
    live: string;
    open: string;
    source: string;
    builtWith: string;
    sourceOn: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "projectsGrid";
}

export interface PlatformTeaserBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  eyebrow?: string | null;
  title: string;
  intro?: string | null;
  highlights?:
    | {
        value: string;
        label: string;
        id?: string | null;
      }[]
    | null;
  /**
   * Shown as cards with each page's card label, summary and icon (its Card tab).
   */
  pages: (number | Page)[];
  readMore: string;
  linkLabel: string;
  linkPage: number | Page;
  id?: string | null;
  blockName?: string | null;
  blockType: "platformTeaser";
}

export interface PlatformMapBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  intro?: string | null;
  apps: {
    host: string;
    name: string;
    detail: string;
    address?:
      | (
          | "none"
          | "SITE_URL"
          | "USER_DIRECTORY_URL"
          | "API_URL"
          | "STORYBOOK_URL"
          | "SHOP_URL"
          | "SALESFORCE_URL"
          | "page"
        )
      | null;
    page?: (number | null) | Page;
    id?: string | null;
  }[];
  id?: string | null;
  blockName?: string | null;
  blockType: "platformMap";
}

export interface StackBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  eyebrow?: string | null;
  title: string;
  intro?: string | null;
  pipelineLabel: string;
  pipeline: {
    /**
     * A Lucide icon (lucide.dev/icons).
     */
    icon?:
      | (
          | "Activity"
          | "ArrowDown"
          | "ArrowRight"
          | "ArrowUpRight"
          | "BellRing"
          | "Blocks"
          | "BookOpen"
          | "Braces"
          | "Code"
          | "Compass"
          | "Container"
          | "Database"
          | "Download"
          | "Eye"
          | "FileBraces"
          | "FileCode"
          | "Filter"
          | "FingerprintPattern"
          | "FlaskConical"
          | "FolderGit2"
          | "FolderKanban"
          | "Forward"
          | "Gauge"
          | "GitBranch"
          | "GitPullRequest"
          | "Globe"
          | "Inbox"
          | "KeyRound"
          | "Laptop"
          | "Link2"
          | "ListChecks"
          | "LockKeyhole"
          | "LogIn"
          | "LogOut"
          | "Mail"
          | "MailCheck"
          | "MessagesSquare"
          | "MoonStar"
          | "Palette"
          | "PenTool"
          | "Repeat"
          | "Rocket"
          | "ScrollText"
          | "Search"
          | "Send"
          | "Server"
          | "ShieldCheck"
          | "Split"
          | "Ticket"
          | "UserCheck"
          | "UserPlus"
          | "UserRoundCheck"
          | "Users"
          | "Workflow"
          | "Wrench"
          | "Zap"
        )
      | null;
    title: string;
    detail: string;
    id?: string | null;
  }[];
  pieces?:
    | {
        /**
         * A Lucide icon (lucide.dev/icons).
         */
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        title: string;
        description: string;
        tags?: string[] | null;
        id?: string | null;
      }[]
    | null;
  toolsTitle: string;
  toolGroups?:
    | {
        group: string;
        tools?:
          | {
              name: string;
              url: string;
              /**
               * The name in the logo's simpleicons.org address, such as nextdotjs. Leave empty to use the icon below.
               */
              logo?: string | null;
              logoPath?: string | null;
              /**
               * Used when there's no logo.
               */
              icon?:
                | (
                    | "Activity"
                    | "ArrowDown"
                    | "ArrowRight"
                    | "ArrowUpRight"
                    | "BellRing"
                    | "Blocks"
                    | "BookOpen"
                    | "Braces"
                    | "Code"
                    | "Compass"
                    | "Container"
                    | "Database"
                    | "Download"
                    | "Eye"
                    | "FileBraces"
                    | "FileCode"
                    | "Filter"
                    | "FingerprintPattern"
                    | "FlaskConical"
                    | "FolderGit2"
                    | "FolderKanban"
                    | "Forward"
                    | "Gauge"
                    | "GitBranch"
                    | "GitPullRequest"
                    | "Globe"
                    | "Inbox"
                    | "KeyRound"
                    | "Laptop"
                    | "Link2"
                    | "ListChecks"
                    | "LockKeyhole"
                    | "LogIn"
                    | "LogOut"
                    | "Mail"
                    | "MailCheck"
                    | "MessagesSquare"
                    | "MoonStar"
                    | "Palette"
                    | "PenTool"
                    | "Repeat"
                    | "Rocket"
                    | "ScrollText"
                    | "Search"
                    | "Send"
                    | "Server"
                    | "ShieldCheck"
                    | "Split"
                    | "Ticket"
                    | "UserCheck"
                    | "UserPlus"
                    | "UserRoundCheck"
                    | "Users"
                    | "Workflow"
                    | "Wrench"
                    | "Zap"
                  )
                | null;
              id?: string | null;
            }[]
          | null;
        id?: string | null;
      }[]
    | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "stack";
}

export interface FlowsBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  rows: {
    label: string;
    steps: {
      /**
       * A Lucide icon (lucide.dev/icons).
       */
      icon?:
        | (
            | "Activity"
            | "ArrowDown"
            | "ArrowRight"
            | "ArrowUpRight"
            | "BellRing"
            | "Blocks"
            | "BookOpen"
            | "Braces"
            | "Code"
            | "Compass"
            | "Container"
            | "Database"
            | "Download"
            | "Eye"
            | "FileBraces"
            | "FileCode"
            | "Filter"
            | "FingerprintPattern"
            | "FlaskConical"
            | "FolderGit2"
            | "FolderKanban"
            | "Forward"
            | "Gauge"
            | "GitBranch"
            | "GitPullRequest"
            | "Globe"
            | "Inbox"
            | "KeyRound"
            | "Laptop"
            | "Link2"
            | "ListChecks"
            | "LockKeyhole"
            | "LogIn"
            | "LogOut"
            | "Mail"
            | "MailCheck"
            | "MessagesSquare"
            | "MoonStar"
            | "Palette"
            | "PenTool"
            | "Repeat"
            | "Rocket"
            | "ScrollText"
            | "Search"
            | "Send"
            | "Server"
            | "ShieldCheck"
            | "Split"
            | "Ticket"
            | "UserCheck"
            | "UserPlus"
            | "UserRoundCheck"
            | "Users"
            | "Workflow"
            | "Wrench"
            | "Zap"
          )
        | null;
      title: string;
      detail: string;
      id?: string | null;
    }[];
    id?: string | null;
  }[];
  id?: string | null;
  blockName?: string | null;
  blockType: "flows";
}

export interface AccessTableBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  intro?: string | null;
  columns: {
    app: string;
    group: string;
    unlocks: string;
  };
  rows: {
    app: string;
    /**
     * Shown as code.
     */
    group: string;
    unlocks: string;
    id?: string | null;
  }[];
  id?: string | null;
  blockName?: string | null;
  blockType: "accessTable";
}

export interface AddressCardsBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  items: {
    address: string;
    job: string;
    id?: string | null;
  }[];
  id?: string | null;
  blockName?: string | null;
  blockType: "addressCards";
}

export interface EmailSendersBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  title: string;
  senders: {
    /**
     * A Lucide icon (lucide.dev/icons).
     */
    icon?:
      | (
          | "Activity"
          | "ArrowDown"
          | "ArrowRight"
          | "ArrowUpRight"
          | "BellRing"
          | "Blocks"
          | "BookOpen"
          | "Braces"
          | "Code"
          | "Compass"
          | "Container"
          | "Database"
          | "Download"
          | "Eye"
          | "FileBraces"
          | "FileCode"
          | "Filter"
          | "FingerprintPattern"
          | "FlaskConical"
          | "FolderGit2"
          | "FolderKanban"
          | "Forward"
          | "Gauge"
          | "GitBranch"
          | "GitPullRequest"
          | "Globe"
          | "Inbox"
          | "KeyRound"
          | "Laptop"
          | "Link2"
          | "ListChecks"
          | "LockKeyhole"
          | "LogIn"
          | "LogOut"
          | "Mail"
          | "MailCheck"
          | "MessagesSquare"
          | "MoonStar"
          | "Palette"
          | "PenTool"
          | "Repeat"
          | "Rocket"
          | "ScrollText"
          | "Search"
          | "Send"
          | "Server"
          | "ShieldCheck"
          | "Split"
          | "Ticket"
          | "UserCheck"
          | "UserPlus"
          | "UserRoundCheck"
          | "Users"
          | "Workflow"
          | "Wrench"
          | "Zap"
        )
      | null;
    title: string;
    description: string;
    items?: string[] | null;
    id?: string | null;
  }[];
  preview: {
    title: string;
    fromLabel: string;
    from: string;
    subject: string;
    heading: string;
    greeting: string;
    body: string;
    button: string;
    caption: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "emailSenders";
}

export interface ThemeDemoBlock {
  /**
   * Used in links to this section (#id). Lowercase letters, digits and dashes.
   */
  anchor: string;
  eyebrow?: string | null;
  title: string;
  intro?: string | null;
  note: string;
  presetsLabel: string;
  themeLabel: string;
  locked: {
    /**
     * For visitors.
     */
    title: string;
    body: string;
    signIn: string;
    /**
     * For signed-in people who aren't members yet.
     */
    memberTitle: string;
    memberBody: string;
    requestAccess: string;
    refresh: string;
  };
  roles: {
    primary: {
      label: string;
      hint: string;
    };
    secondary: {
      label: string;
      hint: string;
    };
    accent: {
      label: string;
      hint: string;
    };
  };
  preview: {
    title: string;
    heading: string;
    primary: {
      button: string;
      link: string;
      progress: string;
    };
    secondary: {
      tile: string;
      tag: string;
      body: string;
    };
    accent: {
      button: string;
      text: string;
      /**
       * Highlighted after the text.
       */
      match: string;
    };
    all: string;
    link: string;
    componentsLink: {
      type:
        "page" | "url" | "email" | "project" | "requestAccess" | "apiSpec" | "status" | "mainSite";
      newTab?: boolean | null;
      page?: (number | null) | Page;
      url?: string | null;
      project?: (number | null) | Project;
      projectTarget?: ("default" | "app" | "docs" | "source") | null;
      /**
       * The app ticked on the Request access page. Empty: this site.
       */
      requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
      /**
       * An id on that page, such as flow-title, added after #.
       */
      anchor?: string | null;
      /**
       * A file name: the browser downloads the file instead of opening it.
       */
      download?: string | null;
    };
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "themeDemo";
}

export interface ApiReferenceBlock {
  /**
   * The project whose live API is shown.
   */
  project: number | Project;
  specPath: string;
  points?:
    | {
        /**
         * A Lucide icon (lucide.dev/icons).
         */
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        title: string;
        description: string;
        id?: string | null;
      }[]
    | null;
  loading: string;
  unavailable: {
    title: string;
    description: string;
  };
  facts: {
    version: string;
    endpoints: string;
    groups: string;
    authentication: string;
  };
  authNames: {
    bearer: string;
    /**
     * Other HTTP schemes; {scheme} is the scheme, such as Basic.
     */
    http: string;
    oauth2: string;
    openIdConnect: string;
    apiKey: string;
    mutualTLS: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "apiReference";
}

export interface DirectoryHeroBlock {
  tag: string;
  tagIcon?:
    | (
        | "Activity"
        | "ArrowDown"
        | "ArrowRight"
        | "ArrowUpRight"
        | "BellRing"
        | "Blocks"
        | "BookOpen"
        | "Braces"
        | "Code"
        | "Compass"
        | "Container"
        | "Database"
        | "Download"
        | "Eye"
        | "FileBraces"
        | "FileCode"
        | "Filter"
        | "FingerprintPattern"
        | "FlaskConical"
        | "FolderGit2"
        | "FolderKanban"
        | "Forward"
        | "Gauge"
        | "GitBranch"
        | "GitPullRequest"
        | "Globe"
        | "Inbox"
        | "KeyRound"
        | "Laptop"
        | "Link2"
        | "ListChecks"
        | "LockKeyhole"
        | "LogIn"
        | "LogOut"
        | "Mail"
        | "MailCheck"
        | "MessagesSquare"
        | "MoonStar"
        | "Palette"
        | "PenTool"
        | "Repeat"
        | "Rocket"
        | "ScrollText"
        | "Search"
        | "Send"
        | "Server"
        | "ShieldCheck"
        | "Split"
        | "Ticket"
        | "UserCheck"
        | "UserPlus"
        | "UserRoundCheck"
        | "Users"
        | "Workflow"
        | "Wrench"
        | "Zap"
      )
    | null;
  headline: string;
  /**
   * Part of the headline, drawn in the brand gradient.
   */
  highlight?: string | null;
  intro: string;
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  summary: {
    show?: boolean | null;
    users: string;
    countries: string;
    interests: string;
  };
  preview: {
    /**
     * Typed into the example search box.
     */
    query: string;
    rows?:
      | {
          name: string;
          job: string;
          /**
           * Two-letter code.
           */
          country: string;
          match?: boolean | null;
          id?: string | null;
        }[]
      | null;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "directoryHero";
}

export interface UserDirectoryBlock {
  heading: {
    title: string;
    intro: string;
    add: string;
    /**
     * The button's tooltip, with its keyboard shortcut.
     */
    addHint: string;
  };
  stats: {
    users: string;
    averageAge: string;
    countries: string;
    topInterest: string;
  };
  toolbar: {
    searchPlaceholder: string;
    /**
     * The search box's name for screen readers.
     */
    search: string;
    clearSearch: string;
    /**
     * The sort menu's name for screen readers.
     */
    sort: string;
    /**
     * The sort used while searching.
     */
    bestMatch: string;
    /**
     * The card/table switch's name for screen readers.
     */
    layout: string;
    cards: string;
    table: string;
  };
  sorts: {
    idDesc: string;
    idAsc: string;
    nameAsc: string;
    nameDesc: string;
    ageAsc: string;
    ageDesc: string;
    countryAsc: string;
    countryDesc: string;
  };
  filters: {
    button: string;
    title: string;
    clearAll: string;
    country: string;
    anyCountry: string;
    age: string;
    anyAge: string;
    interests: string;
    matchAll: string;
    showOne: string;
    showMany: string;
    activeCountry: string;
    activeAge: string;
    remove: string;
  };
  results: {
    /**
     * Table column.
     */
    name: string;
    /**
     * Table column.
     */
    age: string;
    /**
     * Table column.
     */
    country: string;
    /**
     * Table column, and the tags' name for screen readers.
     */
    interests: string;
    /**
     * Table column, read out only.
     */
    actions: string;
    yearsOld: string;
    edit: string;
    delete: string;
    editUser: string;
    deleteUser: string;
  };
  empty: {
    noUsersTitle: string;
    noUsersBody: string;
    noMatchSearch: string;
    noMatchFilters: string;
    noMatchBody: string;
    clear: string;
  };
  pagination: {
    nav: string;
    showing: string;
    of: string;
    previous: string;
    next: string;
    page: string;
    perPage: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "userDirectory";
}

export interface UserProfileBlock {
  labels: {
    back: string;
    yearsOld: string;
    email: string;
    phone: string;
    location: string;
    jobTitle: string;
    memberSince: string;
    lastUpdated: string;
    notProvided: string;
    interests: string;
    edit: string;
    delete: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "userProfile";
}

export interface ShopHeroBlock {
  eyebrow?: string | null;
  headline: string;
  /**
   * The headline's end, drawn in the brand gradient.
   */
  highlight?: string | null;
  /**
   * Shown when the Shopify store has no description of its own. {name} is the site's name.
   */
  intro: string;
  actions?:
    | {
        label: string;
        style?: ("primary" | "secondary" | "accent" | "ghost") | null;
        size?: ("default" | "sm" | "lg") | null;
        icon?:
          | (
              | "Activity"
              | "ArrowDown"
              | "ArrowRight"
              | "ArrowUpRight"
              | "BellRing"
              | "Blocks"
              | "BookOpen"
              | "Braces"
              | "Code"
              | "Compass"
              | "Container"
              | "Database"
              | "Download"
              | "Eye"
              | "FileBraces"
              | "FileCode"
              | "Filter"
              | "FingerprintPattern"
              | "FlaskConical"
              | "FolderGit2"
              | "FolderKanban"
              | "Forward"
              | "Gauge"
              | "GitBranch"
              | "GitPullRequest"
              | "Globe"
              | "Inbox"
              | "KeyRound"
              | "Laptop"
              | "Link2"
              | "ListChecks"
              | "LockKeyhole"
              | "LogIn"
              | "LogOut"
              | "Mail"
              | "MailCheck"
              | "MessagesSquare"
              | "MoonStar"
              | "Palette"
              | "PenTool"
              | "Repeat"
              | "Rocket"
              | "ScrollText"
              | "Search"
              | "Send"
              | "Server"
              | "ShieldCheck"
              | "Split"
              | "Ticket"
              | "UserCheck"
              | "UserPlus"
              | "UserRoundCheck"
              | "Users"
              | "Workflow"
              | "Wrench"
              | "Zap"
            )
          | null;
        iconPosition?: ("start" | "end") | null;
        link: {
          type:
            | "page"
            | "url"
            | "email"
            | "project"
            | "requestAccess"
            | "apiSpec"
            | "status"
            | "mainSite";
          newTab?: boolean | null;
          page?: (number | null) | Page;
          url?: string | null;
          project?: (number | null) | Project;
          projectTarget?: ("default" | "app" | "docs" | "source") | null;
          /**
           * The app ticked on the Request access page. Empty: this site.
           */
          requestApp?: ("portfolio" | "user-directory" | "api" | "cms") | null;
          /**
           * An id on that page, such as flow-title, added after #.
           */
          anchor?: string | null;
          /**
           * A file name: the browser downloads the file instead of opening it.
           */
          download?: string | null;
        };
        id?: string | null;
      }[]
    | null;
  id?: string | null;
  blockName?: string | null;
  blockType: "shopHero";
}

export interface ShopProductsBlock {
  eyebrow?: string | null;
  /**
   * Leave empty when a page header comes first.
   */
  title?: string | null;
  intro?: string | null;
  source?: ("all" | "collection" | "picked") | null;
  collection?: string | null;
  /**
   * Shown in this order.
   */
  products?:
    | {
        handle: string;
        id?: string | null;
      }[]
    | null;
  /**
   * Leave empty for every product, 12 to a page.
   */
  limit?: number | null;
  sortMenu?: boolean | null;
  labels: {
    noProducts: string;
    showing: string;
    /**
     * The page links' name for screen readers.
     */
    pagination: string;
    previous: string;
    next: string;
    pageOf: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "shopProducts";
}

export interface ShopCollectionsBlock {
  eyebrow?: string | null;
  /**
   * Leave empty when a page header comes first.
   */
  title?: string | null;
  intro?: string | null;
  /**
   * Leave empty for every collection. Picked ones are shown in this order.
   */
  collections?:
    | {
        handle: string;
        id?: string | null;
      }[]
    | null;
  /**
   * Leave empty for every collection.
   */
  limit?: number | null;
  labels: {
    /**
     * The link on each card. {title} is the collection's name, in lower case.
     */
    shopCollection: string;
    /**
     * Shown when the block shows only some.
     */
    allCollections: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "shopCollections";
}

export interface ShopCollectionBlock {
  labels: {
    /**
     * Above the collection's name.
     */
    eyebrow: string;
    empty: string;
    /**
     * The breadcrumb trail's name for screen readers.
     */
    breadcrumb: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "shopCollection";
}

export interface ShopProductBlock {
  labels: {
    quantity: string;
    addToCart: string;
    adding: string;
    soldOut: string;
    unavailable: string;
    noCombination: string;
    /**
     * After “Added to your cart.”
     */
    viewCart: string;
    /**
     * The gallery's thumbnails, read out.
     */
    showPhoto: string;
    relatedEyebrow: string;
    relatedTitle: string;
    specsTitle: string;
    /**
     * The feature list's name for screen readers.
     */
    features: string;
    lowStock: string;
    inStock: string;
    /**
     * The breadcrumb trail's name for screen readers.
     */
    breadcrumb: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "shopProduct";
}

export interface ShopSearchBlock {
  labels: {
    /**
     * The search box's name for screen readers.
     */
    label: string;
    placeholder: string;
    button: string;
    resultsOne: string;
    resultsMany: string;
    noMatchesTitle: string;
    noMatchesBody: string;
    /**
     * Above the results when nothing has been searched for.
     */
    resultsAll: string;
    filters: string;
    /**
     * The button that opens the filters on small screens.
     */
    showFilters: string;
    category: string;
    features: string;
    brand: string;
    price: string;
    availability: string;
    inStockOnly: string;
    priceUnder: string;
    priceBetween: string;
    priceOver: string;
    /**
     * Shown only when JavaScript is off.
     */
    apply: string;
    clearAll: string;
    /**
     * Read out by screen readers.
     */
    removeFilter: string;
    /**
     * Read out by screen readers.
     */
    activeFilters: string;
    showing: string;
    /**
     * The page links' name for screen readers.
     */
    pagination: string;
    previous: string;
    next: string;
    pageOf: string;
    /**
     * The suggestions list's name for screen readers.
     */
    suggestions: string;
    suggestedProducts: string;
    suggestedCollections: string;
    seeAll: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "shopSearch";
}

export interface ShopCartBlock {
  eyebrow?: string | null;
  title: string;
  /**
   * Under the title when the cart has items. {items} is the count.
   */
  intro: string;
  labels: {
    itemOne: string;
    itemMany: string;
    emptyTitle: string;
    emptyBody: string;
    startShopping: string;
    each: string;
    /**
     * Read out beside each line's count.
     */
    quantity: string;
    oneFewer: string;
    oneMore: string;
    remove: string;
    summary: string;
    items: string;
    subtotal: string;
    shippingNote: string;
    checkout: string;
    testCard: string;
    /**
     * The breadcrumb trail's name for screen readers.
     */
    breadcrumb: string;
  };
  id?: string | null;
  blockName?: string | null;
  blockType: "shopCart";
}

/**
 * Created on first sign-in through authentik. Manage access with the cms-editors and cms-viewers groups.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  /**
   * From their authentik groups at each sign-in.
   */
  role: "editor" | "viewer";
  sub: string;
  updatedAt: string;
  createdAt: string;
  collection: "users";
}
