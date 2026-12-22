# 第三方合规检测委托

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch lab-testing-commission
pnpm nx build cli
```

这是电气设备的合规检测流程，不涉及真实样品或检测数据。委托方在 `pre_contract` 渠道提交检测项和资质编号，实验室核验后才可签约。合同沿用前置征询的样品编号；没有采样交接凭证不能下达检测任务。

- `standard-test-report`：实验室先登记封签；检测请求返回 `202 Accepted`。实验室网关以 `role.third_party` 签发报告，委托方轮询任务资源，沿 `ev:result` 获取报告后签收。
- `disputed-retest-flow`：委托方在初检报告签发后七天内，对原样品提出异议。回调追加新的复检报告，保留原报告的摘要和样品编号，不能复用原报告编号或摘要。摘要在本案例中是实验室提供的档案值，并非报告签名验真服务。
- 验收反例覆盖资质编号不匹配、无交接凭证、复检时更换样品（HTTP 409），以及缺少必填凭证、覆盖派生字段（HTTP 422）。发布版 `topology.json` 中有两个 HTTP 异步接缝；验收流同时定义了回调和轮询。

[故事报告](.evidence/stories/story.md) · [OpenAPI 3.1](.evidence/delivery/release/openapi.json) · [拓扑](.evidence/delivery/release/topology.json) · [HTTP 验收计划](.evidence/acceptance/evidence-acceptance.json)

## 运行案例

从仓库根目录执行 `pnpm install`、`pnpm nx build cli`，再运行：

```sh
pnpm evidence check --workspace examples/lab-testing-commission --scope 803bbeac-8fdd-598d-a038-316de4ce310e
pnpm evidence story --workspace examples/lab-testing-commission --flow standard-test-report
pnpm evidence export --workspace examples/lab-testing-commission --verify
```

在桌面端打开本工作区，按 `Cmd/Ctrl+3` 回放 `standard-test-report`。选中「合规检测申请」并用 What-If 模拟未签发或逾期签发，查看报告签收如何受影响。切换到 `disputed-retest-flow`，比较两份报告及其引用的样品和档案。
