// Configuração do Eleventy (gerador de site estático)
// Entrada: src/  |  Saída: _site/ (é essa pasta que vai para a VPS)

module.exports = function (eleventyConfig) {
    // Arquivos copiados sem processamento
    eleventyConfig.addPassthroughCopy({ "css": "css" });
    eleventyConfig.addPassthroughCopy({ "js": "js" });
    eleventyConfig.addPassthroughCopy({ "images": "images" });
    eleventyConfig.addPassthroughCopy({ "files": "files" });

    return {
        dir: {
            input: "src",
            includes: "_includes",
            data: "_data",
            output: "_site"
        },
        templateFormats: ["njk", "md", "html"],
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
};
