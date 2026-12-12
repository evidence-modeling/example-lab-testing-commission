# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **合规检测委托协议**
  - 委托方在异议窗口内复检并追溯原报告 \(disputed\-retest\-flow\)
  - 采样交接后异步签发合规检测报告 \(standard\-test\-report\)
- **检测资质初审**
  - 委托方在异议窗口内复检并追溯原报告：检测资质初审 \(disputed\-retest\-flow\-testing\-qualification\)
  - 采样交接后异步签发合规检测报告：检测资质初审 \(standard\-test\-report\-testing\-qualification\)

## 合规检测委托协议

<a id="story-disputed-retest-flow"></a>

### 委托方在异议窗口内复检并追溯原报告

**端到端旅程** [委托方在异议窗口内复检并追溯原报告](journeys.md#journey-disputed-retest-flow)

**业务目标**：逐步核对委托方在异议窗口内复检并追溯原报告中的单据流转、经办责任与履约依据。

#### 1. 资质申报方签署《合规检测委托协议》

2026年9月1日 11:00 UTC · 资质申报方（设备委托单位） → 资质审核员（认证检测机构）

[`sign-from-proposal.testing-offerContractTestCommission`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer--test-commissions.json#/post) · `ev:sign-test-commission`


双方签署检测委托，项目及样品编号不允许客户端改写。

##### 合规检测委托协议

- 签订时间：2026年9月1日 11:00 UTC
- 样品编号：fixture\-unit\-2030（按「合同只允许引用已核对的样品」自动核算）
- 约定检测项目：electrical\-safety（按「合规检测项目来自前置征询」自动核算）

> **协同待办**：待委托方接续采样交接申请。

#### 2. 委托方发起《采样交接申请》

2026年9月2日 09:00 UTC · 委托方（设备委托单位） → 实验室（认证检测机构）

[`requestRequestSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff.json#/post) · `ev:request-sample-handoff`

- **承接第 1 步**：资质申报方签署《合规检测委托协议》

委托方提交待检电气设备，申请采样交接。

##### 采样交接申请

- 发起时间：2026年9月2日 09:00 UTC
- 截止时间：2026年9月3日 09:00 UTC（按「采样交接申请的办理时限」自动核算）

> **协同待办**：待实验室于2026年9月3日 09:00 UTC前接续采样交接凭证。

#### 3. 实验室确认《采样交接凭证》

2026年9月2日 10:00 UTC · 实验室（认证检测机构） → 委托方（设备委托单位）

[`confirmConfirmationSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff--confirmation.json#/post) · `ev:confirm-sample-handoff`

- **承接第 2 步**：委托方发起《采样交接申请》

实验室按清单查对样品并登记封签。

##### 采样交接凭证

- 样品封签编号：seal\-334
- 确认时间：2026年9月2日 10:00 UTC
- 样品编号：fixture\-unit\-2030（按「交接须用签约样品编号」自动核算）

> **协同待办**：待委托方接续合规检测申请。

#### 4. 委托方发起《合规检测申请》

2026年9月2日 11:00 UTC · 委托方（设备委托单位） → 实验室（认证检测机构）

[`requestRequestLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test.json#/post) · `ev:request-lab-test`

- **承接第 3 步**：实验室确认《采样交接凭证》

检测申请受理后返回 202，样品进入七天检测窗口。

##### 合规检测申请

- 发起时间：2026年9月2日 11:00 UTC
- 截止时间：2026年9月9日 11:00 UTC（按「合规检测申请的办理时限」自动核算）

> **协同待办**：待实验室回调网关于2026年9月9日 11:00 UTC前接续签发检测报告。

#### 5. 实验室回调网关确认《签发检测报告》

2026年9月6日 09:00 UTC · 实验室回调网关 → 委托方（设备委托单位）

[`confirmConfirmationLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test--confirmation.json#/post) · `ev:confirm-lab-test`

- **承接第 4 步**：委托方发起《合规检测申请》

实验室回调网关签发检测报告，委托方从任务的结果链接读取报告。

##### 签发检测报告

- 报告档案编号：report\-3133
- 确认时间：2026年9月6日 09:00 UTC
- 签发报告摘要：sha256\-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a
- 样品编号：fixture\-unit\-2030（按「签发报告沿用交接时的样品编号」自动核算）

> **协同待办**：待委托方接续异议复检申请。

#### 6. 委托方发起《异议复检申请》

2026年9月8日 09:00 UTC · 委托方（设备委托单位） → 实验室（认证检测机构）

[`requestRequestRetest`](../delivery/release/paths/test-commissions--contractId--retest.json#/post) · `ev:request-retest`

- **承接第 5 步**：实验室回调网关确认《签发检测报告》

委托方在七天内提出读数异议并引用原封签样品。

##### 异议复检申请

- 样品编号：fixture\-unit\-2030
- 发起时间：2026年9月8日 09:00 UTC
- 复检理由：申请复核异常读数
- 截止时间：2026年9月15日 09:00 UTC（按「异议复检申请的办理时限」自动核算）

> **协同待办**：待实验室回调网关于2026年9月15日 09:00 UTC前接续签发复检报告。

#### 7. 实验室回调网关确认《签发复检报告》

2026年9月12日 09:00 UTC · 实验室回调网关 → 委托方（设备委托单位）

[`confirmConfirmationRetest`](../delivery/release/paths/test-commissions--contractId--retest--confirmation.json#/post) · `ev:confirm-retest`

- **承接第 6 步**：委托方发起《异议复检申请》

网关提交独立复检报告，记录原报告摘要及同一件样品编号。

##### 签发复检报告

- 复检报告档案编号：report\-3133\-retest
- 确认时间：2026年9月12日 09:00 UTC
- 复检报告摘要：sha256\-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1
- 样品编号：fixture\-unit\-2030（按「复检报告沿用初检样品编号」自动核算）
- 原报告摘要：sha256\-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a（按「新报告归档被复检的原报告摘要，不覆盖原件」自动核算）

<a id="story-standard-test-report"></a>

### 采样交接后异步签发合规检测报告

**端到端旅程** [采样交接后异步签发合规检测报告](journeys.md#journey-standard-test-report)

**业务目标**：逐步核对采样交接后异步签发合规检测报告中的单据流转、经办责任与履约依据。

#### 1. 资质申报方签署《合规检测委托协议》

2026年9月1日 11:00 UTC · 资质申报方（设备委托单位） → 资质审核员（认证检测机构）

[`sign-from-proposal.testing-offerContractTestCommission`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer--test-commissions.json#/post) · `ev:sign-test-commission`


双方签署检测委托，项目及样品编号不允许客户端改写。

##### 合规检测委托协议

- 签订时间：2026年9月1日 11:00 UTC
- 样品编号：fixture\-unit\-2030（按「合同只允许引用已核对的样品」自动核算）
- 约定检测项目：electrical\-safety（按「合规检测项目来自前置征询」自动核算）

> **协同待办**：待委托方接续采样交接申请。

#### 2. 委托方发起《采样交接申请》

2026年9月2日 09:00 UTC · 委托方（设备委托单位） → 实验室（认证检测机构）

[`requestRequestSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff.json#/post) · `ev:request-sample-handoff`

- **承接第 1 步**：资质申报方签署《合规检测委托协议》

委托方提交待检电气设备，申请采样交接。

##### 采样交接申请

- 发起时间：2026年9月2日 09:00 UTC
- 截止时间：2026年9月3日 09:00 UTC（按「采样交接申请的办理时限」自动核算）

> **协同待办**：待实验室于2026年9月3日 09:00 UTC前接续采样交接凭证。

#### 3. 实验室确认《采样交接凭证》

2026年9月2日 10:00 UTC · 实验室（认证检测机构） → 委托方（设备委托单位）

[`confirmConfirmationSampleHandoff`](../delivery/release/paths/test-commissions--contractId--sample-handoff--confirmation.json#/post) · `ev:confirm-sample-handoff`

- **承接第 2 步**：委托方发起《采样交接申请》

实验室按清单查对样品并登记封签。

##### 采样交接凭证

- 样品封签编号：seal\-334
- 确认时间：2026年9月2日 10:00 UTC
- 样品编号：fixture\-unit\-2030（按「交接须用签约样品编号」自动核算）

> **协同待办**：待委托方接续合规检测申请。

#### 4. 委托方发起《合规检测申请》

2026年9月2日 11:00 UTC · 委托方（设备委托单位） → 实验室（认证检测机构）

[`requestRequestLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test.json#/post) · `ev:request-lab-test`

- **承接第 3 步**：实验室确认《采样交接凭证》

检测申请受理后返回 202，样品进入七天检测窗口。

##### 合规检测申请

- 发起时间：2026年9月2日 11:00 UTC
- 截止时间：2026年9月9日 11:00 UTC（按「合规检测申请的办理时限」自动核算）

> **协同待办**：待实验室回调网关于2026年9月9日 11:00 UTC前接续签发检测报告。

#### 5. 实验室回调网关确认《签发检测报告》

2026年9月6日 09:00 UTC · 实验室回调网关 → 委托方（设备委托单位）

[`confirmConfirmationLabTest`](../delivery/release/paths/test-commissions--contractId--lab-test--confirmation.json#/post) · `ev:confirm-lab-test`

- **承接第 4 步**：委托方发起《合规检测申请》

实验室回调网关签发检测报告，委托方从任务的结果链接读取报告。

##### 签发检测报告

- 报告档案编号：report\-3133
- 确认时间：2026年9月6日 09:00 UTC
- 签发报告摘要：sha256\-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a
- 样品编号：fixture\-unit\-2030（按「签发报告沿用交接时的样品编号」自动核算）

> **协同待办**：待实验室接续报告签收申请。

#### 6. 实验室发起《报告签收申请》

2026年9月6日 10:00 UTC · 实验室（认证检测机构） → 委托方（设备委托单位）

[`requestRequestReportDelivery`](../delivery/release/paths/test-commissions--contractId--report-delivery.json#/post) · `ev:request-report-delivery`

- **承接第 5 步**：实验室回调网关确认《签发检测报告》

实验室申请委托方签收正式报告。

##### 报告签收申请

- 发起时间：2026年9月6日 10:00 UTC
- 截止时间：2026年9月7日 10:00 UTC（按「报告签收申请的办理时限」自动核算）

> **协同待办**：待委托方于2026年9月7日 10:00 UTC前接续报告签收回执。

#### 7. 委托方确认《报告签收回执》

2026年9月6日 11:00 UTC · 委托方（设备委托单位） → 实验室（认证检测机构）

[`confirmConfirmationReportDelivery`](../delivery/release/paths/test-commissions--contractId--report-delivery--confirmation.json#/post) · `ev:confirm-report-delivery`

- **承接第 6 步**：实验室发起《报告签收申请》

委托方签收并保留原报告摘要。

##### 报告签收回执

- 确认时间：2026年9月6日 11:00 UTC
- 已签收的原报告摘要：sha256\-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a（按「签收回执归档原件摘要」自动核算）

## 检测资质初审

<a id="story-disputed-retest-flow-testing-qualification"></a>

### 委托方在异议窗口内复检并追溯原报告：检测资质初审

**端到端旅程** [委托方在异议窗口内复检并追溯原报告](journeys.md#journey-disputed-retest-flow-step-1)

**业务目标**：逐步核对委托方在异议窗口内复检并追溯原报告：检测资质初审中的单据流转、经办责任与履约依据。

#### 1. 资质申报方提出《检测资质征询》

2026年9月1日 09:00 UTC · 资质申报方（设备委托单位） → 资质审核员（认证检测机构）

[`openRfpTestingInquiry`](../delivery/release/paths/testing-inquiries.json#/post) · `ev:open-testing-inquiry`

委托单位归档有效资质并提交电气安全检测项目和样品编号。

##### 检测资质征询

- 有效资质归档编号：qualification\-2030
- 样品编号：fixture\-unit\-2030
- 提交时间：2026年9月1日 09:00 UTC
- 检测项目：electrical\-safety
- 截至时间：2026年9月2日 09:00 UTC（按「资质征询有效期为一天」自动核算）

> **协同待办**：待资质审核员于2026年9月2日 09:00 UTC前接续资质及检测项确认。

#### 2. 资质审核员出具《资质及检测项确认》

2026年9月1日 10:00 UTC · 资质审核员（认证检测机构） → 资质申报方（设备委托单位）

[`proposeProposalTestingOffer`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer.json#/post) · `ev:propose-testing-offer`

- **承接第 1 步**：资质申报方提出《检测资质征询》

实验室审核资质并确认待检测项目，允许转入签约。

##### 资质及检测项确认

- 复核的资质编号：qualification\-2030
- 提交时间：2026年9月1日 10:00 UTC
- 资质是否通过：是
- 截至时间：2026年9月2日 10:00 UTC（按「检测项确认当天有效」自动核算）

<a id="story-standard-test-report-testing-qualification"></a>

### 采样交接后异步签发合规检测报告：检测资质初审

**端到端旅程** [采样交接后异步签发合规检测报告](journeys.md#journey-standard-test-report-step-1)

**业务目标**：逐步核对采样交接后异步签发合规检测报告：检测资质初审中的单据流转、经办责任与履约依据。

#### 1. 资质申报方提出《检测资质征询》

2026年9月1日 09:00 UTC · 资质申报方（设备委托单位） → 资质审核员（认证检测机构）

[`openRfpTestingInquiry`](../delivery/release/paths/testing-inquiries.json#/post) · `ev:open-testing-inquiry`

委托单位归档有效资质并提交电气安全检测项目和样品编号。

##### 检测资质征询

- 有效资质归档编号：qualification\-2030
- 样品编号：fixture\-unit\-2030
- 提交时间：2026年9月1日 09:00 UTC
- 检测项目：electrical\-safety
- 截至时间：2026年9月2日 09:00 UTC（按「资质征询有效期为一天」自动核算）

> **协同待办**：待资质审核员于2026年9月2日 09:00 UTC前接续资质及检测项确认。

#### 2. 资质审核员出具《资质及检测项确认》

2026年9月1日 10:00 UTC · 资质审核员（认证检测机构） → 资质申报方（设备委托单位）

[`proposeProposalTestingOffer`](../delivery/release/paths/testing-inquiries--inquiryId--testing-offer.json#/post) · `ev:propose-testing-offer`

- **承接第 1 步**：资质申报方提出《检测资质征询》

实验室审核资质并确认待检测项目，允许转入签约。

##### 资质及检测项确认

- 复核的资质编号：qualification\-2030
- 提交时间：2026年9月1日 10:00 UTC
- 资质是否通过：是
- 截至时间：2026年9月2日 10:00 UTC（按「检测项确认当天有效」自动核算）
