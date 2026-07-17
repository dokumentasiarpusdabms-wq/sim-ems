const App = {

  start() {

    return HtmlService
      .createTemplateFromFile('index')
      .evaluate()
      .setTitle('SIM-EMS');

  }

};