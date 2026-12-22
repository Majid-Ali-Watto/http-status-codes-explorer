/** @type {import('next-sitemap').IConfig} */
module.exports = {
	siteUrl: "https://httpstatuscodesexplorer.vercel.app/", // keep in sync with src/assets/site.ts
	generateRobotsTxt: true,
	generateIndexSitemap: false,
	autoLastmod: false, // a build date is not a content change
};
