# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

<a id="journey-disputed-retest-flow"></a>

## 委托方在异议窗口内复检并追溯原报告

起点故事 [`disputed-retest-flow`](story.md#story-disputed-retest-flow)

```mermaid
flowchart TD
  s1["1. 资质申报方 · 检测资质征询"]
  s2["2. 资质审核员 · 资质及检测项确认"]
  s1 --> s2
  s3["3. 资质申报方 · 合规检测委托协议"]
  s2 --> s3
  s4["4. 委托方 · 采样交接申请"]
  s3 --> s4
  s5["5. 实验室 · 采样交接凭证"]
  s4 --> s5
  s6["6. 委托方 · 合规检测申请"]
  s5 --> s6
  s7["7. 实验室回调网关 · 签发检测报告"]
  s6 --> s7
  s8["8. 委托方 · 异议复检申请"]
  s7 --> s8
  s9["9. 实验室回调网关 · 签发复检报告"]
  s8 --> s9
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-disputed-retest-flow-step-1"></a>1 | 检测资质初审 · [委托方在异议窗口内复检并追溯原报告：检测资质初审](story.md#story-disputed-retest-flow-testing-qualification) | `disputed-retest-flow-testing-qualification#qualify` | 资质申报方 · 检测资质征询 | [`openRfpTestingInquiry`](../delivery/release/paths/testing-inquiries.json#/post) · `ev:open-testing-inquiry` |
| <a id="journey-disputed-retest-flow-step-2"></a>2 | 检测资质初审 · [委托方在异议窗口内复检并追溯原报告：检测资质初审](story.md#story-disputed-retest-flow-testing-qualification) | `disputed-retest-flow-testing-qualification#offer` | 资质审核员 · 资质及检测项确认 | [`proposeProposalTestingOffer`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer.json#/post) · `ev:propose-testing-offer` |
| <a id="journey-disputed-retest-flow-step-3"></a>3 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#agreement` | 资质申报方 · 合规检测委托协议 | [`sign-from-proposal.testing-offerContractTestCommission`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer--test-commissions.json#/post) · `ev:sign-test-commission` |
| <a id="journey-disputed-retest-flow-step-4"></a>4 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#handoff` | 委托方 · 采样交接申请 | [`requestRequestSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff.json#/post) · `ev:request-sample-handoff` |
| <a id="journey-disputed-retest-flow-step-5"></a>5 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#custody` | 实验室 · 采样交接凭证 | [`confirmConfirmationSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff--confirmation.json#/post) · `ev:confirm-sample-handoff` |
| <a id="journey-disputed-retest-flow-step-6"></a>6 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#run` | 委托方 · 合规检测申请 | [`requestRequestLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test.json#/post) · `ev:request-lab-test` |
| <a id="journey-disputed-retest-flow-step-7"></a>7 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#report` | 实验室回调网关 · 签发检测报告 | [`confirmConfirmationLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test--confirmation.json#/post) · `ev:confirm-lab-test` |
| <a id="journey-disputed-retest-flow-step-8"></a>8 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#retest` | 委托方 · 异议复检申请 | [`requestRequestRetest`](../delivery/release/paths/test-commissions--contractId--retest.json#/post) · `ev:request-retest` |
| <a id="journey-disputed-retest-flow-step-9"></a>9 | 合规检测委托协议 · [委托方在异议窗口内复检并追溯原报告](story.md#story-disputed-retest-flow) | `disputed-retest-flow#revised` | 实验室回调网关 · 签发复检报告 | [`confirmConfirmationRetest`](../delivery/release/paths/test-commissions--contractId--retest--confirmation.json#/post) · `ev:confirm-retest` |

<a id="journey-standard-test-report"></a>

## 采样交接后异步签发合规检测报告

起点故事 [`standard-test-report`](story.md#story-standard-test-report)

```mermaid
flowchart TD
  s1["1. 资质申报方 · 检测资质征询"]
  s2["2. 资质审核员 · 资质及检测项确认"]
  s1 --> s2
  s3["3. 资质申报方 · 合规检测委托协议"]
  s2 --> s3
  s4["4. 委托方 · 采样交接申请"]
  s3 --> s4
  s5["5. 实验室 · 采样交接凭证"]
  s4 --> s5
  s6["6. 委托方 · 合规检测申请"]
  s5 --> s6
  s7["7. 实验室回调网关 · 签发检测报告"]
  s6 --> s7
  s8["8. 实验室 · 报告签收申请"]
  s7 --> s8
  s9["9. 委托方 · 报告签收回执"]
  s8 --> s9
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-standard-test-report-step-1"></a>1 | 检测资质初审 · [采样交接后异步签发合规检测报告：检测资质初审](story.md#story-standard-test-report-testing-qualification) | `standard-test-report-testing-qualification#qualify` | 资质申报方 · 检测资质征询 | [`openRfpTestingInquiry`](../delivery/release/paths/testing-inquiries.json#/post) · `ev:open-testing-inquiry` |
| <a id="journey-standard-test-report-step-2"></a>2 | 检测资质初审 · [采样交接后异步签发合规检测报告：检测资质初审](story.md#story-standard-test-report-testing-qualification) | `standard-test-report-testing-qualification#offer` | 资质审核员 · 资质及检测项确认 | [`proposeProposalTestingOffer`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer.json#/post) · `ev:propose-testing-offer` |
| <a id="journey-standard-test-report-step-3"></a>3 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#agreement` | 资质申报方 · 合规检测委托协议 | [`sign-from-proposal.testing-offerContractTestCommission`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer--test-commissions.json#/post) · `ev:sign-test-commission` |
| <a id="journey-standard-test-report-step-4"></a>4 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#handoff` | 委托方 · 采样交接申请 | [`requestRequestSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff.json#/post) · `ev:request-sample-handoff` |
| <a id="journey-standard-test-report-step-5"></a>5 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#custody` | 实验室 · 采样交接凭证 | [`confirmConfirmationSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff--confirmation.json#/post) · `ev:confirm-sample-handoff` |
| <a id="journey-standard-test-report-step-6"></a>6 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#run` | 委托方 · 合规检测申请 | [`requestRequestLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test.json#/post) · `ev:request-lab-test` |
| <a id="journey-standard-test-report-step-7"></a>7 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#report` | 实验室回调网关 · 签发检测报告 | [`confirmConfirmationLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test--confirmation.json#/post) · `ev:confirm-lab-test` |
| <a id="journey-standard-test-report-step-8"></a>8 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#deliver` | 实验室 · 报告签收申请 | [`requestRequestReportDelivery`](../delivery/release/paths/test-commissions--contractId--report-delivery.json#/post) · `ev:request-report-delivery` |
| <a id="journey-standard-test-report-step-9"></a>9 | 合规检测委托协议 · [采样交接后异步签发合规检测报告](story.md#story-standard-test-report) | `standard-test-report#received` | 委托方 · 报告签收回执 | [`confirmConfirmationReportDelivery`](../delivery/release/paths/test-commissions--contractId--report-delivery--confirmation.json#/post) · `ev:confirm-report-delivery` |
