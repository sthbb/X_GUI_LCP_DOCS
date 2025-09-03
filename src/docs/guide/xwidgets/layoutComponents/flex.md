# Flex 布局

flex 布局是基于 CSS Flex 实现的布局效果

## 基本用法

```json
{
    "ctype": "c-page",
    "body": [
      "伸缩盒子",
      "<h1>hello flex</h1>",
      {
        ctype: "c-n-flex",
        justify: "flex-start",
        alignItems: "center",
        direction: "row",
        className: "TEST",
        style: {
          height: "300px",
          flexDirection: "",
          justifyContent: "",
          alignItems: "",
          flexWrap: "wrap",
          position: "relative",
          width: "301px",
          overflowX: "scroll"
        },
        body: [],
        },
      }
    ]
  }
```

<!-- @include: ../../../componentsDoc/nflex/src/CFlex.md{2-} -->
