const path = require("path");
const { defineConfig } = require("vue-docgen-cli");
const fs = require("fs");
const vueDocs = require("vue-docgen-api");
const baseButtonDefinition = require("./docs/utils/definition/baseButtonDefinition.js");
const baseFormItemDefinition = require("./docs/utils/definition/baseFormItemDefinition.js");
const baseWidgetDefinition = require("./docs/utils/definition/baseWidgetDefinition.js");

//获取Definition.js文件中的属性 方法事件
function getDefinitionInfo(filePath) {
  const data = fs.readFileSync(filePath, "utf8");

  //Definition.js文件为空时
  if (
    !data ||
    (!data.includes("baseFormItemDefinition") &&
      !data.includes("baseButtonDefinition") &&
      !data.includes("baseWidgetDefinition") &&
      !data.includes("propsDefinition"))
  ) {
    return "";
  }

  let propsDefinition = baseWidgetDefinition.propsDefinition;
  let result = null;
  //判断当前组件是公用组件、按钮、formItem
  if (data.includes("baseFormItemDefinition")) {
    propsDefinition += baseFormItemDefinition.propsDefinition;
    result =
      data
        .split(" propsDefinition: ")[1]
        .split("方法的定义")[0]
        .replaceAll(
          "...baseFormItemDefinition.propsDefinition,",
          propsDefinition
        ) + "\r\n";
  } else if (data.includes("baseButtonDefinition")) {
    propsDefinition += baseButtonDefinition.propsDefinition;
    result =
      data
        .split(" propsDefinition: ")[1]
        .split("方法的定义")[0]
        .replaceAll(
          "...baseButtonDefinition.propsDefinition,",
          propsDefinition
        ) + "\r\n";
  } else {
    result =
      data
        .split(" propsDefinition: ")[1]
        .split("方法的定义")[0]
        .replaceAll(
          "...baseWidgetDefinition.propsDefinition,",
          propsDefinition
        ) + "\r\n" ?? "";
  }

  return result.slice(0, -9);
}

//替换源代码
const replaceSourceCode = (_inputCode, props) => {
  return _inputCode.replace("Definition.propsDefinition", props);
};

//替换原vue代码中属性并返回
async function parseSource(_sourceCode, virtualFilePath) {
  // const result = await vueDocs
  //   .parseSource(_sourceCode, virtualFilePath)
  //   .then((s) => {
  //     return s;
  //   });
  // return result;
  const result = await vueDocs
    .parseSource(_sourceCode, virtualFilePath)
    .then((s) => {
      return s;
    });
  return result;
}

//根据组件文件路径获取组件的Definition.js路径
function getComponentDefinitionPath(_filePath) {
  //组件路径
  let componentPath = "";
  //组件的Dedinition.js的文件路径
  let definitionPath = "";

  //对formitem文件夹中的组件路径特殊处理
  if (_filePath.includes("formitem")) {
    componentPath = _filePath.split("formitem\\");
    definitionPath =
      componentPath[0] +
      "formitem\\" +
      componentPath[1].split("\\")[0] +
      "\\Definition.js";
  } else {
    componentPath = _filePath.split("base\\");
    definitionPath =
      componentPath[0] +
      "base\\" +
      componentPath[1].split("\\")[0] +
      "\\Definition.js";
  }
  return definitionPath;
}

module.exports = defineConfig({
  ignore: "true",
  componentsRoot: "./xwidgets/src/widgets/base", // "docs/components", // the folder where CLI will start searching for components.
  // componentsRoot: "./xwidgets/src/widgets/base/container/src", // "docs/components", // the folder where CLI will start searching for components.
  components: "**/[a-zA-Z]*.vue", // the glob to define what files should be documented as components (relative to componentRoot)
  outDir: "docs/componentsDoc", // folder to save components docs in (relative to the current working directry)
  propsParser: async (filePath, source, evt) => {
    try {
      //获取Definition.js的路径
      const definitionPath = getComponentDefinitionPath(filePath);


      //获取属性
      const props = getDefinitionInfo(definitionPath);


      // 读取源文件
      const _inputCode = fs.readFileSync(filePath, {
        encoding: "utf8",
      });

      //替换源文件中的相关属性
      const _targetCode = replaceSourceCode(_inputCode, props);
      // console.log(_targetCode, "_targetCode", 111);

      //从源代码中拿到元数据
      const result = await parseSource(_targetCode, filePath);

      // console.log(_targetCode, "_targetCode");

      // parseSource(_targetCode, filePath, {
      //   addScriptHandlers: [(documentation, componentDefinition, astPath, opt) => {
      //     let a = astPath.get('properties').filter(
      //       (p) => {
      //         console.log(p.node.key.name, 1123);

      //         // return bt.isObjectProperty(p.node) &&
      //         //   p.node.key.name === 'newDndKey'
      //       }

      //     )
      //     // console.log(a, 1123);
      //   }]
      // })
      //   .then((res) => {
      //     // console.log(res, 22);
      //   })
      //   .catch((err) => {
      //     console.log(err);
      //   });
      // console.log(result, "result");
      return [result];
      // return [];
    } catch (err) {
      return [];
    }
  },
  defaultExamples: true,
  editorConfig: {
    theme: 'base16-light'
  },
  simpleEditor: false
});
