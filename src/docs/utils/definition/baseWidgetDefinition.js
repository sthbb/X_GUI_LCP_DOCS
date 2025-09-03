module.exports = {
  propsDefinition: `
    /**
     * 组件id
     */
    id: {
      type: String, //类型
      required: false, //必填
      default: "Identity.newId()", //默认值

      edit: "input-text", //编辑器
      label: "id", //名称
      description: "组件id", //描述

      isExpression: false, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },
    /**
      @ignore
     */
    dndKey: {
      type: String, //字符串
      required: false, //非必填
      description:拖拽,
      default: () => Identity.newDefaultDndKey(), //默认值
    },
    /**
     * 是否禁用
     */
    disabled: {
      type: [Boolean, String], //类型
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
     * 是否显示
     */
    visible: {
      type: [Boolean, String], //类型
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

      edit: "input-switch-expression", //选择或表达式编辑器
      label: "显示", //名称
      description: "是否显示", //描述

      isExpression: true, // 是支持表达式
      isI18n: false, //是否支持多国语言
    },

//事件属性,每个组件都应该有
    /**
     * 事件
     */
    events: {
      type: Object,
      required: false, //非必填
      default: () => {},

      edit: "input-events", //选择或表达式编辑器
      label: "事件", //名称
      description: "事件", //描述
    },
    `,
  //方法的定义
  methodsDefinition: {
    //支持的方法
    supports: [
      {
        name: "setValue",
        args: [],
      },
      {
        name: "getValue",
        args: [],
      },
      {
        name: "reload",
        args: [],
      },
    ],
  },
  //事件的定义
  eventsDefinition: {
    //支持的事件列表
    supports: [],
  },
};
