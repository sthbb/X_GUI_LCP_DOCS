import { defineUserConfig } from "vuepress";
import { hopeTheme } from "vuepress-theme-hope";
import { searchProPlugin } from "vuepress-plugin-search-pro";

export default defineUserConfig({
  base: "/",
  lang: "zh-CN",
  title: "LCP低代码软件开发平台",
  description: "低代码软件开发平台",
  //修改打包后的文件存放目录
  dest: "../publish/www/lcp_docs",
  head: [["link", { rel: "icon", href: "/images/logo.png" }]],
  plugins: [
    searchProPlugin({
      // 索引全部内容
      indexContent: true,
    }),
  ],
  theme: hopeTheme({
    darkmode: "toggle",
    logo: "/images/logo.png",

    navbar: [
      {
        text: "组件库",
        link: "/guide/xwidgets/layoutComponents/page",
        icon: ""
      },
      // {
      //   text: "渲染器",
      //   link: "",
      //   icon: ""
      // },
      // {
      //   text: "设计器",
      //   link: "/guide/xdesigner",
      //   icon: ""
      // }
    ],
    navbarLayout: {
      start: ["Brand"],
      end: ["Links", "Repo", "Outlook", "Search"],
    },
    plugins: {
      mdEnhance: {
        include: true,
      },
    },
    sidebar: [
      // SidebarItem
      {
        text: "布局",
        link: "",
        collapsible: true,
        children: [
          {
            text: "Page页面",
            link: "/guide/xwidgets/layoutComponents/page.md",

          },
          {
            text: "表单",
            link: "/guide/xwidgets/layoutComponents/form.md",
          },
          {
            text: "增删改查",
            link: "/guide/xwidgets/layoutComponents/crud.md",
          },
          {
            text: "Container容器",
            link: "/guide/xwidgets/layoutComponents/container.md",
          },
          {
            text: "Wrapper容器",
            link: "/guide/xwidgets/layoutComponents/wrapper.md",
          },
          {
            text: "Flex伸缩盒子",
            link: "/guide/xwidgets/layoutComponents/flex.md",
          },
          {
            text: "Grid布局容器",
            link: "/guide/xwidgets/layoutComponents/grid.md",
          },
          {
            text: "Grid 2D 布局",
            link: "/guide/xwidgets/layoutComponents/grid-2d.md",
          },
          {
            text: "hbox布局容器",
            link: "/guide/xwidgets/layoutComponents/hbox.md",
          },
          {
            text: "Tabs",
            link: "/guide/xwidgets/layoutComponents/tabs.md",
          },
          {
            text: "折叠面板",
            link: "/guide/xwidgets/layoutComponents/collapse.md",
          },
          {
            text: "折叠器",
            link: "/guide/xwidgets/layoutComponents/collapseGroup.md",
          },
        ],
      },
      {
        text: "数据",
        collapsible: true,
        children: [
          {
            text: "树形表格组件",
            link: "/guide/xwidgets/dataComponents/tableTree.md",
          },
          {
            text: "树形组件",
            link: "/guide/xwidgets/dataComponents/inputTree.md",
          },
        ],
      },
      {
        text: "表单项",
        collapsible: true,
        children: [
          {
            text: "颜色选择",
            link: "/guide/xwidgets/formItemComponents/colorPicker.md",
          },
          {
            text: "复选框",
            link: "/guide/xwidgets/formItemComponents/checkbox.md",
          },
          {
            text: "时间选择",
            link: "/guide/xwidgets/formItemComponents/date.md",
          },
          {
            text: "图片上传",
            link: "/guide/xwidgets/formItemComponents/inputUpload.md",
          },
          {
            text: "文件上传",
            link: "/guide/xwidgets/formItemComponents/inputFile.md",
          },
          {
            text: "数字输入框",
            link: "/guide/xwidgets/formItemComponents/inputnumber.md",
          },
          {
            text: "下拉框",
            link: "/guide/xwidgets/formItemComponents/inputselect.md",
          },
          {
            text: "文本输入框",
            link: "/guide/xwidgets/formItemComponents/inputtext.md",
          },
          {
            text: "富文本",
            link: "/guide/xwidgets/formItemComponents/inputtextarea.md",
          },
          {
            text: "导出文件",
            link: "/guide/xwidgets/formItemComponents/outputfile.md",
          },
          {
            text: "标签组",
            link: "/guide/xwidgets/formItemComponents/tagGroup.md",
          },
          {
            text: "标签",
            link: "/guide/xwidgets/formItemComponents/tag.md",
          },
          {
            text: "单选框",
            link: "/guide/xwidgets/formItemComponents/radio.md",
          },
          {
            text: "Switch开关",
            link: "/guide/xwidgets/formItemComponents/switch.md",
          },
          {
            text: "穿梭框",
            link: "/guide/xwidgets/formItemComponents/transfer.md",
          },
          {
            text: "时间下拉",
            link: "/guide/xwidgets/formItemComponents/timeSelect.md",
          },
          {
            text: "图标",
            link: "/guide/xwidgets/formItemComponents/icon.md",
          },
        ],
      },
      {
        text: "功能",
        collapsible: true,
        children: [
          {
            text: "对话框",
            link: "guide/xwidgets/functionComponents/dialog.md",
          },
          {
            text: "按钮",
            link: "guide/xwidgets/functionComponents/button.md",
          },
          {
            text: "行为按钮",
            link: "guide/xwidgets/functionComponents/action.md",
          },
          {
            text: "Wafer组件",
            link: "guide/xwidgets/functionComponents/wafer.md",
          },
          {
            text: "Strip组件",
            link: "guide/xwidgets/functionComponents/strip.md",
          },
          {
            text: "循环组件",
            link: "guide/xwidgets/functionComponents/each.md",
          },
        ],
      },
      {
        text: "其他",
        collapsible: true,
        children: [
          {
            text: "Tpl模板",
            link: "guide/xwidgets/otherComponents/tpl.md",
          },
          {
            text: "ace编辑器",
            link: "guide/xwidgets/otherComponents/formatViewer.md",
          },
          {
            text: "Tooltips信息提示",
            link: "guide/xwidgets/otherComponents/tooltips.md",
          },
          {
            text: "下拉菜单",
            link: "guide/xwidgets/otherComponents/dropdown.md",
          },
          {
            text: "Echart图表",
            link: "guide/xwidgets/otherComponents/echart.md",
          },
        ],
      },
    ],
  }),
});
