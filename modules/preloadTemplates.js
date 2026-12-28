export const preloadHandlebarsTemplates = async function () {
    const templatePaths = [
      "/systems/tricube/templates/actors/parts/general.html"
    ];
        return (foundry.applications.handlebars?.loadTemplates ?? loadTemplates)(templatePaths);
};