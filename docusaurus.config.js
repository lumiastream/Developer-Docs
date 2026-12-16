const { themes } = require("prism-react-renderer");
const variablesAlertsSearchIndexPlugin = require("./plugins/variables-alerts-search-index");
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

// With JSDoc @type annotations, IDEs can provide config autocompletion
/** @type {import('@docusaurus/types').DocusaurusConfig} */
(
  module.exports = {
    title: "Lumia Stream Developer Documentation",
    staticDirectories: ["static"],
    tagline: "Connect your app to your stream exactly how you want",
    url: "https://docs.lumiastream.com",
    baseUrl: "/",
    onBrokenLinks: "throw",
    onBrokenMarkdownLinks: "warn",
    favicon: "img/favicon.ico",
    organizationName: "lumiastream", // Usually your GitHub org/user name.
    projectName: "lumiastream", // Usually your repo name.
    markdown: {
      format: "detect",
    },
    plugins: [
      [
        "@docusaurus/plugin-client-redirects",
        {
          redirects: [
            { to: "/intro", from: ["/docs", "/docs/intro"] },
            { to: "/chatbot", from: ["/chatbot/mod-management"] },
            { to: "/plugin-sdk/ai-assistants", from: ["/plugin-sdk/lumia-plugin-gpt"] },
            { to: "/custom-code/what-is-custom-javascript", from: ["/custom-code"] },
            { to: "/custom-overlays/custom-overlays-documentation", from: ["/custom-overlays"] },
            { to: "/mcp/setup", from: ["/mcp"] },
            { to: "/rest/quickstart", from: ["/rest", "/rest/clone-the-repo"] },
            { to: "/rest/next-steps", from: ["/rest/congratulations"] },
            { to: "/websockets/quickstart", from: ["/websockets", "/websockets/clone-the-repo"] },
            { to: "/websockets/next-steps", from: ["/websockets/congratulations"] },
          ],
          createRedirects(existingPath) {
            if (["/", "/intro", "/404.html"].includes(existingPath)) return undefined;
            return [`/docs${existingPath}`];
          },
        },
      ],
      [
        require.resolve("docusaurus-lunr-search"),
        {
          highlightResult: true,
        },
      ],
      variablesAlertsSearchIndexPlugin,
    ],

    presets: [
      [
        "@docusaurus/preset-classic",
        /** @type {import('@docusaurus/preset-classic').Options} */
        ({
          docs: {
            routeBasePath: "/",
            sidebarPath: require.resolve("./sidebars.js"),
            editUrl: "https://github.com/lumiastream/Developer-Docs",
          },
          theme: {
            customCss: require.resolve("./src/css/custom.css"),
          },
        }),
      ],
    ],

    themeConfig:
      /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
      ({
        image: "https://storage.lumiastream.com/lumia-stream-banner-website-seo.png",
        metadata: [
          { name: "twitter:site", content: "@lumiastream" },

          // Open Graph
          { property: "og:type", content: "website" },
          { property: "og:site_name", content: "Lumia Stream Developer Documentation" },
        ],
        navbar: {
          title: "Lumia Stream Developers",
          logo: {
            alt: "Lumia Stream Logo",
            src: "img/logo.svg",
          },
          items: [
            {
              to: "/intro",
              position: "left",
              label: "API Docs",
              activeBaseRegex: "docs/(intro)?$",
            },
            {
              to: "/mcp/setup",
              position: "left",
              label: "MCP",
              activeBasePath: "docs/mcp",
            },
            {
              to: "/variables",
              position: "left",
              label: "Variables",
              activeBaseRegex: "docs/(variables)?$",
            },
            {
              to: "/chatbot",
              label: "Chatbot Commands",
              position: "left",
              activeBasePath: "docs/chatbot",
            },
            {
              to: "/alerts",
              label: "Alerts",
              position: "left",
              activeBasePath: "docs/alerts",
            },
            {
              to: "/tts",
              label: "TTS",
              position: "left",
              activeBasePath: "docs/tts",
            },
            {
              to: "/custom-code/what-is-custom-javascript",
              label: "Custom code",
              position: "left",
              activeBasePath: "docs/custom-code",
            },
            {
              to: "/custom-overlays/custom-overlays-documentation",
              label: "Custom overlays",
              position: "left",
              activeBasePath: "docs/custom-overlays",
            },
            {
              to: "/plugin-sdk/overview",
              label: "Plugin SDK",
              position: "left",
              activeBasePath: "docs/plugin-sdk",
            },
            {
              href: "https://github.com/lumiastream/Developer-Docs",
              label: "GitHub",
              position: "right",
            },
          ],
        },
        footer: {
          style: "dark",
          links: [
            {
              title: "API",
              items: [
                {
                  label: "Intro",
                  to: "/intro",
                },
                {
                  label: "Rest",
                  to: "/rest/quickstart",
                },
                {
                  label: "Websockets",
                  to: "/websockets/quickstart",
                },
                {
                  label: "MCP",
                  to: "/mcp/setup",
                },
              ],
            },
            {
              title: "Community",
              items: [
                {
                  label: "Discord",
                  href: "https://discord.gg/R8rCaKb",
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com/lumiastream",
                },
                {
                  label: "Youtube",
                  href: "https://youtube.com/lumiastream",
                },
                {
                  label: "Instagram",
                  href: "https://instagram.com/lumiastream",
                },
              ],
            },
            {
              title: "More",
              items: [
                {
                  label: "Main Website",
                  href: "https://lumiastream.com",
                },
                {
                  label: "Forum",
                  href: "https://forum.lumiastream.com",
                },
                {
                  label: "Supported Devices",
                  href: "https://lumiastream.com/supported-brands",
                },
                {
                  label: "Amazon Storefront",
                  href: "https://www.amazon.com/shop/lumiastream",
                },
                {
                  label: "GitHub",
                  href: "https://github.com/lumiastream/Developer-Docs",
                },
              ],
            },
          ],
          copyright: `Copyright © ${new Date().getFullYear()} Lumia Stream, LLC. Built with lots of Lights.`,
        },
        prism: {
          theme: lightCodeTheme,
          darkTheme: darkCodeTheme,
        },
      }),
  }
);
