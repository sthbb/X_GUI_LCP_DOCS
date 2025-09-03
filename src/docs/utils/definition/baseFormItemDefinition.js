const baseWidgetDefinition = require("./baseWidgetDefinition.js");
module.exports = {
  propsDefinition: `
    /**
     * 表单项的name
     */
    name: {
      type: String, //类型
      required: false, //必填
      default: () => "name1", //默认值

      edit: "input-text", //编辑器
      label: "name", //名称
      description: "", //描述

      isExpression: false, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },
    /**
     * 表单项的label
     */
    label: {
      type: String, //类型
      required: false, //必填
      default: () => undefined, //默认值

      edit: "input-text", //编辑器
      label: "label", //名称
      description: "表单项的label", //描述

      isExpression: true, // 是支持表达式
      isI18n: true, //是否支持多国语言
    },
    /**
     * 表单项label的宽度
     */
    labelWidth: {
      type: [String, Number], //类型
      required: false, //必填
      default: () => "", //默认值

      edit: "input-text", //编辑器
      label: "label", //名称
      description: "表单项的label", //描述

      isExpression: false, // 是支持表达式
      isI18n: true, //是否支持多国语言
    },
    /**
     * 验证规则
     */
    rules: {
      type: Array, //类型
      required: false, //非必填
      default: () => [], //默认值
      edit: "input-rules", //选择或表达式编辑器

      label: "验证规则", //名称
      description: "验证规则", //描述
      isExpression: false, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },
    /**
     * 是否只读
     */
    readonly: {
      type: Boolean, //类型
      required: false, //非必填
      default: () => false, //默认值
      options: [
        {
          label: "是",
          value: true,
        },
        {
          label: "否",
          value: false,
        },
      ], //属性的选项

      edit: "input-switch-expression", //选择或表达式编辑器
      label: "只读", //名称
      description: "是否只读", //描述

      isExpression: true, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },
    /**
     * 是否禁用
     */
    disabled: {
      type: Boolean, //类型
      required: false, //非必填
      default: () => false, //默认值
      options: [
        {
          label: "是",
          value: true,
        },
        {
          label: "否",
          value: false,
        },
      ], //属性的选项

      edit: "input-switch-expression", //选择或表达式编辑器
      label: "禁用", //名称
      description: "是否禁用", //描述

      isExpression: true, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },
    /**
     * 编辑模式
     */
    editMode: {
      type: Boolean, //类型
      required: false, //非必填
      default: () => true, //默认值
      options: [
        {
          label: "是",
          value: true,
        },
        {
          label: "否",
          value: false,
        },
      ], //属性的选项

      edit: "input-switch", //选择或表达式编辑器
      label: "编辑模式", //名称
      description: "编辑模式:编辑、只读", //描述

      isExpression: false, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },
  `,
  methodsDefinition: {
    supports: [...baseWidgetDefinition.methodsDefinition.supports],
  },
  eventsDefinition: {
    supports: [...baseWidgetDefinition.eventsDefinition.supports],
  },
};
