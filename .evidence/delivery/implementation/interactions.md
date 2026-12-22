# 业务调用说明

[研发任务](tasks.md) · [实现计划](plan.json) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json)

<a id="cap-read-route-list-ce85d33e-f6f0-5987-a4f0--024ffee9e9211a13594aa74c34fa761b14fe425606ec6cecc8483a2bc7aed42c"></a>

## [检测资质征询列表](slices/cap-read-route-list-ce85d33e-f6f0-5987-a4f0--024ffee9e9211a13594aa74c34fa761b14fe425606ec6cecc8483a2bc7aed42c.json)

<a id="cap-read-route-list-ce85d33e-f6f0-5987-a4f0--024ffee9e9211a13594aa74c34fa761b14fe425606ec6cecc8483a2bc7aed42c--interaction-72dc5c2c6db3e288bb3265228cc37fcc11ab06d2b33c283a372ad5df4214d2fb"></a>

### 检测资质征询列表

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-b6654c19f7f98ed46fd0748152cd788ec27ef626495a6c3bd2114b11665a1c46) · [前端对接](tasks.md#implementation-task-0c3f78d21fbf36c3c19a44b61d806f2d3ca952800a2ccb1602dc951a7188700f) · [HTTP 验收](tasks.md#implementation-task-1ec5173ef4b3cecfc9aec1727396cf1f966637089327266f86d0c4b3177a6353)
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-read-route-list-ce85d33e-f6f0-5987-a4f0--024ffee9e9211a13594aa74c34fa761b14fe425606ec6cecc8483a2bc7aed42c--interaction-72dc5c2c6db3e288bb3265228cc37fcc11ab06d2b33c283a372ad5df4214d2fb--9ca49c39a5b31a041151d65b2f622c2fec746b4040c1b43d8545bfa5eb185868"></a>

#### `read.context-testing-qualification-cdce9c428800#get-1`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `listRfpTestingInquiry` · `GET /testing-inquiries`
- **场景前置** `disputed-retest-flow-testing-qualification#qualify`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-ce85d33e-f6f0-5987-a4f0--024ffee9e9211a13594aa74c34fa761b14fe425606ec6cecc8483a2bc7aed42c--interaction-7d31c5ed0ddf53b17ab43de10fc85fc7b85669a7e383e6c2d65a7dd5fea3e0e1"></a>

### 检测资质征询列表

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-b6654c19f7f98ed46fd0748152cd788ec27ef626495a6c3bd2114b11665a1c46) · [前端对接](tasks.md#implementation-task-0c3f78d21fbf36c3c19a44b61d806f2d3ca952800a2ccb1602dc951a7188700f) · [HTTP 验收](tasks.md#implementation-task-1ec5173ef4b3cecfc9aec1727396cf1f966637089327266f86d0c4b3177a6353)
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-read-route-list-ce85d33e-f6f0-5987-a4f0--024ffee9e9211a13594aa74c34fa761b14fe425606ec6cecc8483a2bc7aed42c--interaction-7d31c5ed0ddf53b17ab43de10fc85fc7b85669a7e383e6c2d65a7dd5fea3e0e1--738e5264c91c1ae01d689dd387d1dd7159e8423125a3ad9fea40ef97a6d0b6f4"></a>

#### `read.context-testing-qualification-cdce9c428800#get-2`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `listRfpTestingInquiry` · `GET /testing-inquiries`
- **场景前置** `disputed-retest-flow-testing-qualification#qualify`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-0bff6309-0088-59da-a973--d388cf065c2af329590371f56b94d8ed41ea214b5e8cb4c62ba06ca216421f1c"></a>

## [读取资源详情](slices/cap-read-route-read-0bff6309-0088-59da-a973--d388cf065c2af329590371f56b94d8ed41ea214b5e8cb4c62ba06ca216421f1c.json)

<a id="cap-read-route-read-0bff6309-0088-59da-a973--d388cf065c2af329590371f56b94d8ed41ea214b5e8cb4c62ba06ca216421f1c--interaction-1cb8429158638f170f5ff8880512a0c557cf301a03aad3f5db56ba3e7592ec2b"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#report`
- **关联任务** [服务端](tasks.md#implementation-task-e1777d7bc10c2c6cb306767fc23499f0c8cb288c33518f1e87deefdf5cb28019) · [前端对接](tasks.md#implementation-task-5f3d884982f25b66e12ec182a23a17914184eff68bd4eebda0d783d94855a07d) · [HTTP 验收](tasks.md#implementation-task-6f8a1de88a625f880060fbc2c2a789720d506a02688566edc0cca4fb1280af92)
- **成功结果** `0bff6309-0088-59da-a973-aa5ac9740f24` · `0bff6309-0088-59da-a973-aa5ac9740f24.id` · `0bff6309-0088-59da-a973-aa5ac9740f24.confirmed_at` · `0bff6309-0088-59da-a973-aa5ac9740f24.sample_id` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_ref` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_digest`

<a id="cap-read-route-read-0bff6309-0088-59da-a973--d388cf065c2af329590371f56b94d8ed41ea214b5e8cb4c62ba06ca216421f1c--interaction-1cb8429158638f170f5ff8880512a0c557cf301a03aad3f5db56ba3e7592ec2b--36f5cc95efda59c3dcaed4da767662d6b145dab71447637e237a73f1b879caf2"></a>

#### `read.context-test-commission-031519d937b3#get-13`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readConfirmationLabTest` · `GET /lab-test-confirmations/{labTestConfirmationId}`
- **场景前置** `disputed-retest-flow#report`
- **资源绑定** `labTestConfirmationId` 来自 `disputed-retest-flow_capture_13_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-0bff6309-0088-59da-a973--d388cf065c2af329590371f56b94d8ed41ea214b5e8cb4c62ba06ca216421f1c--interaction-762c3e3f78316534f51d7b4ea33d6b37d2b43d3ff0a6bb5bc899581d5601e9e8"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#report`
- **关联任务** [服务端](tasks.md#implementation-task-e1777d7bc10c2c6cb306767fc23499f0c8cb288c33518f1e87deefdf5cb28019) · [前端对接](tasks.md#implementation-task-5f3d884982f25b66e12ec182a23a17914184eff68bd4eebda0d783d94855a07d) · [HTTP 验收](tasks.md#implementation-task-6f8a1de88a625f880060fbc2c2a789720d506a02688566edc0cca4fb1280af92)
- **成功结果** `0bff6309-0088-59da-a973-aa5ac9740f24` · `0bff6309-0088-59da-a973-aa5ac9740f24.id` · `0bff6309-0088-59da-a973-aa5ac9740f24.confirmed_at` · `0bff6309-0088-59da-a973-aa5ac9740f24.sample_id` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_ref` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_digest`

<a id="cap-read-route-read-0bff6309-0088-59da-a973--d388cf065c2af329590371f56b94d8ed41ea214b5e8cb4c62ba06ca216421f1c--interaction-762c3e3f78316534f51d7b4ea33d6b37d2b43d3ff0a6bb5bc899581d5601e9e8--634bd9f6535011edbf66b44a839caa74f00812b0dd23445d1b3a7c44c6aa81c3"></a>

#### `read.context-test-commission-031519d937b3#get-14`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readConfirmationLabTest` · `GET /lab-test-confirmations/{labTestConfirmationId}`
- **场景前置** `disputed-retest-flow#report`
- **资源绑定** `labTestConfirmationId` 来自 `disputed-retest-flow_capture_13_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-16b25794-b3ee-5899-ae02--879f065f46ce59150c352076ef4167e40a38ae8a189501943a1bcb68bd4d3e3e"></a>

## [读取资源详情](slices/cap-read-route-read-16b25794-b3ee-5899-ae02--879f065f46ce59150c352076ef4167e40a38ae8a189501943a1bcb68bd4d3e3e.json)

<a id="cap-read-route-read-16b25794-b3ee-5899-ae02--879f065f46ce59150c352076ef4167e40a38ae8a189501943a1bcb68bd4d3e3e--interaction-13f355e8964864f99bc42d514e378cc84a99d54fb2cdaa0e62e82c2db121f895"></a>

### 读取资源详情

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `disputed-retest-flow-testing-qualification#offer`
- **关联任务** [服务端](tasks.md#implementation-task-69587e7cb6b48f18a3c2f785b0a6d57bb3ba65d8f25cabd037ebfdfd4b7c692c) · [前端对接](tasks.md#implementation-task-5a28e8607753db952e67fc4a1a76941bee5ff0c3338aa9424eda3fd161c5c487) · [HTTP 验收](tasks.md#implementation-task-0df3a9cd4783b9c0d488aafd30185d3983ee04717235baa410a3f2ea47ec5d41)
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`

<a id="cap-read-route-read-16b25794-b3ee-5899-ae02--879f065f46ce59150c352076ef4167e40a38ae8a189501943a1bcb68bd4d3e3e--interaction-13f355e8964864f99bc42d514e378cc84a99d54fb2cdaa0e62e82c2db121f895--c434ad787c3c425737a141676fec2a17188ae2537cbc51e74422eee431ca5d44"></a>

#### `read.context-testing-qualification-cdce9c428800#get-6`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `readProposalTestingOffer` · `GET /testing-offers/{testingOfferId}`
- **场景前置** `disputed-retest-flow-testing-qualification#offer`
- **资源绑定** `testingOfferId` 来自 `read_2_testingOfferId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-16b25794-b3ee-5899-ae02--879f065f46ce59150c352076ef4167e40a38ae8a189501943a1bcb68bd4d3e3e--interaction-5fe293c001e9fbd5715eb7b2a9cedc680f11df314639735b4e012a268fa42de9"></a>

### 读取资源详情

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow-testing-qualification#offer`
- **关联任务** [服务端](tasks.md#implementation-task-69587e7cb6b48f18a3c2f785b0a6d57bb3ba65d8f25cabd037ebfdfd4b7c692c) · [前端对接](tasks.md#implementation-task-5a28e8607753db952e67fc4a1a76941bee5ff0c3338aa9424eda3fd161c5c487) · [HTTP 验收](tasks.md#implementation-task-0df3a9cd4783b9c0d488aafd30185d3983ee04717235baa410a3f2ea47ec5d41)
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`

<a id="cap-read-route-read-16b25794-b3ee-5899-ae02--879f065f46ce59150c352076ef4167e40a38ae8a189501943a1bcb68bd4d3e3e--interaction-5fe293c001e9fbd5715eb7b2a9cedc680f11df314639735b4e012a268fa42de9--82aba3e4f5a09479f560b6c641afc0d154738f0728dccc837f23c4d8be36e8dd"></a>

#### `read.context-testing-qualification-cdce9c428800#get-5`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `readProposalTestingOffer` · `GET /testing-offers/{testingOfferId}`
- **场景前置** `disputed-retest-flow-testing-qualification#offer`
- **资源绑定** `testingOfferId` 来自 `read_2_testingOfferId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-1d4cb15f-bdd8-5718-a974--4ec97f25978e858e8323339316e65c4bc5d4ff661972d6e34f30b3042dbdeb32"></a>

## [读取资源详情](slices/cap-read-route-read-1d4cb15f-bdd8-5718-a974--4ec97f25978e858e8323339316e65c4bc5d4ff661972d6e34f30b3042dbdeb32.json)

<a id="cap-read-route-read-1d4cb15f-bdd8-5718-a974--4ec97f25978e858e8323339316e65c4bc5d4ff661972d6e34f30b3042dbdeb32--interaction-69bf3ded44c319f2898c1334ba66b4386ba8959c22e1c4e1d6b72e28afb38992"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#custody`
- **关联任务** [服务端](tasks.md#implementation-task-e712fde20632c4dcbc17872b2571cb2652cf31122cec4fcbd68eecf46b8b1072) · [前端对接](tasks.md#implementation-task-afc3ac6a7231ff4e501089657722ac6822d87cbc341835e34b02d2f580654e61) · [HTTP 验收](tasks.md#implementation-task-51c0c2d757420c3b98088e81f155ebb43f6d2a37a31922a23fae551795af51fd)
- **成功结果** `1d4cb15f-bdd8-5718-a974-4432732efbf3` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.confirmed_at` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.sample_id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.seal_ref`

<a id="cap-read-route-read-1d4cb15f-bdd8-5718-a974--4ec97f25978e858e8323339316e65c4bc5d4ff661972d6e34f30b3042dbdeb32--interaction-69bf3ded44c319f2898c1334ba66b4386ba8959c22e1c4e1d6b72e28afb38992--99e03fa73030fdea911347f3766cb6ea4f7e4ec4898b3c4015feb2614221f9c9"></a>

#### `read.context-test-commission-031519d937b3#get-18`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readConfirmationSampleHandoff` · `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **场景前置** `disputed-retest-flow#custody`
- **资源绑定** `sampleHandoffConfirmationId` 来自 `disputed-retest-flow_capture_9_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-1d4cb15f-bdd8-5718-a974--4ec97f25978e858e8323339316e65c4bc5d4ff661972d6e34f30b3042dbdeb32--interaction-72449485f075d1a0f416b03acf458e054b52f2d6d977fd5a00e6f2854b498762"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#custody`
- **关联任务** [服务端](tasks.md#implementation-task-e712fde20632c4dcbc17872b2571cb2652cf31122cec4fcbd68eecf46b8b1072) · [前端对接](tasks.md#implementation-task-afc3ac6a7231ff4e501089657722ac6822d87cbc341835e34b02d2f580654e61) · [HTTP 验收](tasks.md#implementation-task-51c0c2d757420c3b98088e81f155ebb43f6d2a37a31922a23fae551795af51fd)
- **成功结果** `1d4cb15f-bdd8-5718-a974-4432732efbf3` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.confirmed_at` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.sample_id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.seal_ref`

<a id="cap-read-route-read-1d4cb15f-bdd8-5718-a974--4ec97f25978e858e8323339316e65c4bc5d4ff661972d6e34f30b3042dbdeb32--interaction-72449485f075d1a0f416b03acf458e054b52f2d6d977fd5a00e6f2854b498762--4defd6af78543b7c918e251864a1d8ed470ce88c38cb5227e75ac65e93006c80"></a>

#### `read.context-test-commission-031519d937b3#get-17`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readConfirmationSampleHandoff` · `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **场景前置** `disputed-retest-flow#custody`
- **资源绑定** `sampleHandoffConfirmationId` 来自 `disputed-retest-flow_capture_9_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-6a5c8a15-f655-55c5-a295--65979f1ebddb75d42b442d078bbeb7728bd2d10e2e946c52102573f323d82113"></a>

## [读取资源详情](slices/cap-read-route-read-6a5c8a15-f655-55c5-a295--65979f1ebddb75d42b442d078bbeb7728bd2d10e2e946c52102573f323d82113.json)

<a id="cap-read-route-read-6a5c8a15-f655-55c5-a295--65979f1ebddb75d42b442d078bbeb7728bd2d10e2e946c52102573f323d82113--interaction-54bf57cd965690919ac25c4b480a9e1c4cc7860e5ae2960dd9a2f563676653e1"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#retest`
- **关联任务** [服务端](tasks.md#implementation-task-a39fe354d6fb13b8aadd6bfbb1e34b0ff35973c96707e122de107b369b16423b) · [前端对接](tasks.md#implementation-task-0e4abf2b02116f867a20935c7f229b3833c1ee72a5875c62ee4dcf98a2eb130e) · [HTTP 验收](tasks.md#implementation-task-11ab4674f8cc82cce4889c1cb1f744c217774ee0c7df49c29ea79d46273f530b)
- **成功结果** `6a5c8a15-f655-55c5-a295-2add0a454156` · `6a5c8a15-f655-55c5-a295-2add0a454156.id` · `6a5c8a15-f655-55c5-a295-2add0a454156.started_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.expired_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.sample_id` · `6a5c8a15-f655-55c5-a295-2add0a454156.reason`

<a id="cap-read-route-read-6a5c8a15-f655-55c5-a295--65979f1ebddb75d42b442d078bbeb7728bd2d10e2e946c52102573f323d82113--interaction-54bf57cd965690919ac25c4b480a9e1c4cc7860e5ae2960dd9a2f563676653e1--01f71e7474cf5f708feb443b897ec9ee90c49f65f63afb3f077199d273431309"></a>

#### `read.context-test-commission-031519d937b3#get-23`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readRequestRetest` · `GET /retest-requests/{retestRequestId}`
- **场景前置** `disputed-retest-flow#retest`
- **资源绑定** `retestRequestId` 来自 `disputed-retest-flow_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`

<a id="cap-read-route-read-6a5c8a15-f655-55c5-a295--65979f1ebddb75d42b442d078bbeb7728bd2d10e2e946c52102573f323d82113--interaction-5fd1833746f5c2d336c04476eeadc95bfe5991e999ecdb81960aa8077394a107"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#retest`
- **关联任务** [服务端](tasks.md#implementation-task-a39fe354d6fb13b8aadd6bfbb1e34b0ff35973c96707e122de107b369b16423b) · [前端对接](tasks.md#implementation-task-0e4abf2b02116f867a20935c7f229b3833c1ee72a5875c62ee4dcf98a2eb130e) · [HTTP 验收](tasks.md#implementation-task-11ab4674f8cc82cce4889c1cb1f744c217774ee0c7df49c29ea79d46273f530b)
- **成功结果** `6a5c8a15-f655-55c5-a295-2add0a454156` · `6a5c8a15-f655-55c5-a295-2add0a454156.id` · `6a5c8a15-f655-55c5-a295-2add0a454156.started_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.expired_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.sample_id` · `6a5c8a15-f655-55c5-a295-2add0a454156.reason`

<a id="cap-read-route-read-6a5c8a15-f655-55c5-a295--65979f1ebddb75d42b442d078bbeb7728bd2d10e2e946c52102573f323d82113--interaction-5fd1833746f5c2d336c04476eeadc95bfe5991e999ecdb81960aa8077394a107--11c474d7083f9a596ef965e362692e5e78026a23c2a73a21b97613d85f2f4111"></a>

#### `read.context-test-commission-031519d937b3#get-24`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readRequestRetest` · `GET /retest-requests/{retestRequestId}`
- **场景前置** `disputed-retest-flow#retest`
- **资源绑定** `retestRequestId` 来自 `disputed-retest-flow_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`

<a id="cap-read-route-read-7758a1e7-2ecf-5928-aa63--2f651267339f16cec70a948e58bdbf9c032ea7a051a307481344cf4a6066f9c7"></a>

## [读取资源详情](slices/cap-read-route-read-7758a1e7-2ecf-5928-aa63--2f651267339f16cec70a948e58bdbf9c032ea7a051a307481344cf4a6066f9c7.json)

<a id="cap-read-route-read-7758a1e7-2ecf-5928-aa63--2f651267339f16cec70a948e58bdbf9c032ea7a051a307481344cf4a6066f9c7--interaction-654e2a0005b64f0487c81fd7f269c69f8a4312add262dbe0d0a5ef274647bdad"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#revised`
- **关联任务** [服务端](tasks.md#implementation-task-c7e0d38dace4eb4de05506c857538d79d17d7773b10f9950f9184ae4306ee52d) · [前端对接](tasks.md#implementation-task-bc7c992553bc669a9fb80680d5f42b1c0c0fb3be71ee68a3ba32d40b2486d656) · [HTTP 验收](tasks.md#implementation-task-9cdd912bfb440acec95b0e36ea22a96968a2782a47709ce4c902563e04c3e2fd)
- **成功结果** `7758a1e7-2ecf-5928-aa63-3a2914fab686` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.confirmed_at` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.sample_id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.original_report_digest` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_ref` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_digest`

<a id="cap-read-route-read-7758a1e7-2ecf-5928-aa63--2f651267339f16cec70a948e58bdbf9c032ea7a051a307481344cf4a6066f9c7--interaction-654e2a0005b64f0487c81fd7f269c69f8a4312add262dbe0d0a5ef274647bdad--2f1edb6988c0db869304cadec91cea550e6477a067cc259fa7d0a6cbf59222a0"></a>

#### `read.context-test-commission-031519d937b3#get-16`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readConfirmationRetest` · `GET /retest-confirmations/{retestConfirmationId}`
- **场景前置** `disputed-retest-flow#revised`
- **资源绑定** `retestConfirmationId` 来自 `disputed-retest-flow_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-7758a1e7-2ecf-5928-aa63--2f651267339f16cec70a948e58bdbf9c032ea7a051a307481344cf4a6066f9c7--interaction-d62371ee466ce4a96c5ce99d73cae967364097590407f6d295c640bc352d6077"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#revised`
- **关联任务** [服务端](tasks.md#implementation-task-c7e0d38dace4eb4de05506c857538d79d17d7773b10f9950f9184ae4306ee52d) · [前端对接](tasks.md#implementation-task-bc7c992553bc669a9fb80680d5f42b1c0c0fb3be71ee68a3ba32d40b2486d656) · [HTTP 验收](tasks.md#implementation-task-9cdd912bfb440acec95b0e36ea22a96968a2782a47709ce4c902563e04c3e2fd)
- **成功结果** `7758a1e7-2ecf-5928-aa63-3a2914fab686` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.confirmed_at` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.sample_id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.original_report_digest` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_ref` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_digest`

<a id="cap-read-route-read-7758a1e7-2ecf-5928-aa63--2f651267339f16cec70a948e58bdbf9c032ea7a051a307481344cf4a6066f9c7--interaction-d62371ee466ce4a96c5ce99d73cae967364097590407f6d295c640bc352d6077--e6677c5ac6be6bdd77d6d08b5fc9ef4b251cbd7ef9f36d2edcddd06e8a800400"></a>

#### `read.context-test-commission-031519d937b3#get-15`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readConfirmationRetest` · `GET /retest-confirmations/{retestConfirmationId}`
- **场景前置** `disputed-retest-flow#revised`
- **资源绑定** `retestConfirmationId` 来自 `disputed-retest-flow_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-ac006dca-d119-5d50-a69a--53ed6fb88f456ded37cd760857d630c33f2dfb2383d9014ad8b295bbb31e2efa"></a>

## [读取资源详情](slices/cap-read-route-read-ac006dca-d119-5d50-a69a--53ed6fb88f456ded37cd760857d630c33f2dfb2383d9014ad8b295bbb31e2efa.json)

<a id="cap-read-route-read-ac006dca-d119-5d50-a69a--53ed6fb88f456ded37cd760857d630c33f2dfb2383d9014ad8b295bbb31e2efa--interaction-a5224ecc32b06e28604832a4fc9dd550207ede9f060a05ae2f2cabe363da62a0"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#deliver`
- **关联任务** [服务端](tasks.md#implementation-task-14e1871b55ee0c1abb1fdf99f3531fa1daf52a619e06625bf41b2abdf070d611) · [前端对接](tasks.md#implementation-task-90c619b19521666fbed317a3048dcdd04e925becee17e74bad882d61278a4247) · [HTTP 验收](tasks.md#implementation-task-d73e3c7746fa733dfb53ac3aa1c21e059955192bb7b065852bf1423231e36d31)
- **成功结果** `ac006dca-d119-5d50-a69a-bb49b604d085` · `ac006dca-d119-5d50-a69a-bb49b604d085.id` · `ac006dca-d119-5d50-a69a-bb49b604d085.started_at` · `ac006dca-d119-5d50-a69a-bb49b604d085.expired_at`

<a id="cap-read-route-read-ac006dca-d119-5d50-a69a--53ed6fb88f456ded37cd760857d630c33f2dfb2383d9014ad8b295bbb31e2efa--interaction-a5224ecc32b06e28604832a4fc9dd550207ede9f060a05ae2f2cabe363da62a0--648faea14ff2116d9bae136662f6c35b4284e980bef68456d0d327445142f749"></a>

#### `read.context-test-commission-ad5ea09d5305#get-7`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readRequestReportDelivery` · `GET /report-delivery-requests/{reportDeliveryRequestId}`
- **场景前置** `standard-test-report#deliver`
- **资源绑定** `reportDeliveryRequestId` 来自 `standard-test-report_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-ac006dca-d119-5d50-a69a--53ed6fb88f456ded37cd760857d630c33f2dfb2383d9014ad8b295bbb31e2efa--interaction-e868d5a52fdf458bcfec59ed57f1a45643dbc23b9dc787584801ad405869de17"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `standard-test-report#deliver`
- **关联任务** [服务端](tasks.md#implementation-task-14e1871b55ee0c1abb1fdf99f3531fa1daf52a619e06625bf41b2abdf070d611) · [前端对接](tasks.md#implementation-task-90c619b19521666fbed317a3048dcdd04e925becee17e74bad882d61278a4247) · [HTTP 验收](tasks.md#implementation-task-d73e3c7746fa733dfb53ac3aa1c21e059955192bb7b065852bf1423231e36d31)
- **成功结果** `ac006dca-d119-5d50-a69a-bb49b604d085` · `ac006dca-d119-5d50-a69a-bb49b604d085.id` · `ac006dca-d119-5d50-a69a-bb49b604d085.started_at` · `ac006dca-d119-5d50-a69a-bb49b604d085.expired_at`

<a id="cap-read-route-read-ac006dca-d119-5d50-a69a--53ed6fb88f456ded37cd760857d630c33f2dfb2383d9014ad8b295bbb31e2efa--interaction-e868d5a52fdf458bcfec59ed57f1a45643dbc23b9dc787584801ad405869de17--d028d0e539d2748ef9f86d43453874fa26900e16de59a712637227a564a0cbff"></a>

#### `read.context-test-commission-ad5ea09d5305#get-8`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readRequestReportDelivery` · `GET /report-delivery-requests/{reportDeliveryRequestId}`
- **场景前置** `standard-test-report#deliver`
- **资源绑定** `reportDeliveryRequestId` 来自 `standard-test-report_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-ce85d33e-f6f0-5987-a4f0--5a3719d61c440b54f9872e074a4a82bad48d464ab12c811f758a7e98f14d84fe"></a>

## [读取资源详情](slices/cap-read-route-read-ce85d33e-f6f0-5987-a4f0--5a3719d61c440b54f9872e074a4a82bad48d464ab12c811f758a7e98f14d84fe.json)

<a id="cap-read-route-read-ce85d33e-f6f0-5987-a4f0--5a3719d61c440b54f9872e074a4a82bad48d464ab12c811f758a7e98f14d84fe--interaction-5b6f1b276e8292cce4f1367e1be74b63dac8951a57d1d727866567e0244f6ac9"></a>

### 读取资源详情

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-57dd8127938b246be6d31a9e0fe61655c8c99c41d1d818786e9378b60ee90833) · [前端对接](tasks.md#implementation-task-043dc10c11decbbea9ccdfa071a929e399aab2e41d542aeef595a12dbaa6711b) · [HTTP 验收](tasks.md#implementation-task-be023f6b4a2633394027d8b64e20eb99985e67a1719582d785bd6ad8d01615d0)
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-read-route-read-ce85d33e-f6f0-5987-a4f0--5a3719d61c440b54f9872e074a4a82bad48d464ab12c811f758a7e98f14d84fe--interaction-5b6f1b276e8292cce4f1367e1be74b63dac8951a57d1d727866567e0244f6ac9--a0d7a8c781271a2e4eb7996fb3332dce8c066caab4d11ab2603b21f8990e191d"></a>

#### `read.context-testing-qualification-cdce9c428800#get-7`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `readRfpTestingInquiry` · `GET /testing-inquiries/{inquiryId}`
- **场景前置** `disputed-retest-flow-testing-qualification#qualify`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow-testing-qualification_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-ce85d33e-f6f0-5987-a4f0--5a3719d61c440b54f9872e074a4a82bad48d464ab12c811f758a7e98f14d84fe--interaction-83c6a0e4a135762cee46b423c25f756228cb16056b142503f8617b0a8cd8a4f4"></a>

### 读取资源详情

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-57dd8127938b246be6d31a9e0fe61655c8c99c41d1d818786e9378b60ee90833) · [前端对接](tasks.md#implementation-task-043dc10c11decbbea9ccdfa071a929e399aab2e41d542aeef595a12dbaa6711b) · [HTTP 验收](tasks.md#implementation-task-be023f6b4a2633394027d8b64e20eb99985e67a1719582d785bd6ad8d01615d0)
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-read-route-read-ce85d33e-f6f0-5987-a4f0--5a3719d61c440b54f9872e074a4a82bad48d464ab12c811f758a7e98f14d84fe--interaction-83c6a0e4a135762cee46b423c25f756228cb16056b142503f8617b0a8cd8a4f4--ad6c10ef7464e23c0c1313137bd9d8d3b5d854448750511ccc49b6456c6add5f"></a>

#### `read.context-testing-qualification-cdce9c428800#get-8`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `readRfpTestingInquiry` · `GET /testing-inquiries/{inquiryId}`
- **场景前置** `disputed-retest-flow-testing-qualification#qualify`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow-testing-qualification_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-d8b8a3d0-7890-5661-a81c--25fcd21b78d7383642a59f269d7ca71ffdae100dca6c357e4813e9912c2234fa"></a>

## [读取资源详情](slices/cap-read-route-read-d8b8a3d0-7890-5661-a81c--25fcd21b78d7383642a59f269d7ca71ffdae100dca6c357e4813e9912c2234fa.json)

<a id="cap-read-route-read-d8b8a3d0-7890-5661-a81c--25fcd21b78d7383642a59f269d7ca71ffdae100dca6c357e4813e9912c2234fa--interaction-5d19dac87285e4f5dab4bc882d046f68c964051d4721af6d9e42341a485614d8"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#handoff`
- **关联任务** [服务端](tasks.md#implementation-task-1918b417ec6d3ca1b6cc1b6e9d4400e8263f6955a3ee2e150ec2dc3a687d4a47) · [前端对接](tasks.md#implementation-task-20fb705baa20071a1465db65f8384fa6081ca64a921664c8c1bcbe846221e1a8) · [HTTP 验收](tasks.md#implementation-task-c2ca6674d81722f67cd22cff212f72d1bc1a5a45e417191668c99cc123b7d036)
- **成功结果** `d8b8a3d0-7890-5661-a81c-ffba7a61582a` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.id` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.started_at` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.expired_at`

<a id="cap-read-route-read-d8b8a3d0-7890-5661-a81c--25fcd21b78d7383642a59f269d7ca71ffdae100dca6c357e4813e9912c2234fa--interaction-5d19dac87285e4f5dab4bc882d046f68c964051d4721af6d9e42341a485614d8--5f3447be9b5356cda67c6a34611b3314a993ca6dafd818758b64ce89f2853343"></a>

#### `read.context-test-commission-031519d937b3#get-26`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readRequestSampleHandoff` · `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **场景前置** `disputed-retest-flow#handoff`
- **资源绑定** `sampleHandoffRequestId` 来自 `disputed-retest-flow_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`

<a id="cap-read-route-read-d8b8a3d0-7890-5661-a81c--25fcd21b78d7383642a59f269d7ca71ffdae100dca6c357e4813e9912c2234fa--interaction-e7966a6fce132723d8bd6d9ff396708d190290adc5e86d1ed5903f06bd59da18"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#handoff`
- **关联任务** [服务端](tasks.md#implementation-task-1918b417ec6d3ca1b6cc1b6e9d4400e8263f6955a3ee2e150ec2dc3a687d4a47) · [前端对接](tasks.md#implementation-task-20fb705baa20071a1465db65f8384fa6081ca64a921664c8c1bcbe846221e1a8) · [HTTP 验收](tasks.md#implementation-task-c2ca6674d81722f67cd22cff212f72d1bc1a5a45e417191668c99cc123b7d036)
- **成功结果** `d8b8a3d0-7890-5661-a81c-ffba7a61582a` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.id` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.started_at` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.expired_at`

<a id="cap-read-route-read-d8b8a3d0-7890-5661-a81c--25fcd21b78d7383642a59f269d7ca71ffdae100dca6c357e4813e9912c2234fa--interaction-e7966a6fce132723d8bd6d9ff396708d190290adc5e86d1ed5903f06bd59da18--64b572aabbff93dd012d7b60822708469033f5cf78d5e3cc9197f0b5515d6a46"></a>

#### `read.context-test-commission-031519d937b3#get-25`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readRequestSampleHandoff` · `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **场景前置** `disputed-retest-flow#handoff`
- **资源绑定** `sampleHandoffRequestId` 来自 `disputed-retest-flow_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`

<a id="cap-read-route-read-d94d3c23-9021-58bc-ace3--de306a774492ff36c0216e44bb6b758a6ba824c8da235f4015e038960307bf7b"></a>

## [读取资源详情](slices/cap-read-route-read-d94d3c23-9021-58bc-ace3--de306a774492ff36c0216e44bb6b758a6ba824c8da235f4015e038960307bf7b.json)

<a id="cap-read-route-read-d94d3c23-9021-58bc-ace3--de306a774492ff36c0216e44bb6b758a6ba824c8da235f4015e038960307bf7b--interaction-3001f3876835a087d664837257b174297811d1f17b852862c728a7212a2f9d52"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `standard-test-report#received`
- **关联任务** [服务端](tasks.md#implementation-task-81ff0e0cb698d2fa3456cceb028594df65abc9ecfe63fd111dc505a1846aaf27) · [前端对接](tasks.md#implementation-task-0f889400c68978c71be92f75924da517fbc5da86f6589c7150995531978162e8) · [HTTP 验收](tasks.md#implementation-task-6e00a8480879571891f64b6c62f0786dcdb79e65e33a3ff7bafb22f9f4eaf3bc)
- **成功结果** `d94d3c23-9021-58bc-ace3-6f6a702c80bd` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.id` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.confirmed_at` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.original_report_digest`

<a id="cap-read-route-read-d94d3c23-9021-58bc-ace3--de306a774492ff36c0216e44bb6b758a6ba824c8da235f4015e038960307bf7b--interaction-3001f3876835a087d664837257b174297811d1f17b852862c728a7212a2f9d52--e19eca435e21c52f30c0ec9c185ca052838313ba3e80d6f0bd7ddeeef65cf233"></a>

#### `read.context-test-commission-ad5ea09d5305#get-6`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readConfirmationReportDelivery` · `GET /report-delivery-confirmations/{reportDeliveryConfirmationId}`
- **场景前置** `standard-test-report#received`
- **资源绑定** `reportDeliveryConfirmationId` 来自 `read_17_reportDeliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-d94d3c23-9021-58bc-ace3--de306a774492ff36c0216e44bb6b758a6ba824c8da235f4015e038960307bf7b--interaction-e387df61b0fee59ae17066e884642710f617a7d791376410620476d566a87595"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#received`
- **关联任务** [服务端](tasks.md#implementation-task-81ff0e0cb698d2fa3456cceb028594df65abc9ecfe63fd111dc505a1846aaf27) · [前端对接](tasks.md#implementation-task-0f889400c68978c71be92f75924da517fbc5da86f6589c7150995531978162e8) · [HTTP 验收](tasks.md#implementation-task-6e00a8480879571891f64b6c62f0786dcdb79e65e33a3ff7bafb22f9f4eaf3bc)
- **成功结果** `d94d3c23-9021-58bc-ace3-6f6a702c80bd` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.id` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.confirmed_at` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.original_report_digest`

<a id="cap-read-route-read-d94d3c23-9021-58bc-ace3--de306a774492ff36c0216e44bb6b758a6ba824c8da235f4015e038960307bf7b--interaction-e387df61b0fee59ae17066e884642710f617a7d791376410620476d566a87595--86be5410feaf5b33a1f1bfa6e923e62d157c62a3a24fbd2c9785ef8894725e5b"></a>

#### `read.context-test-commission-ad5ea09d5305#get-5`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readConfirmationReportDelivery` · `GET /report-delivery-confirmations/{reportDeliveryConfirmationId}`
- **场景前置** `standard-test-report#received`
- **资源绑定** `reportDeliveryConfirmationId` 来自 `read_17_reportDeliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-fa194860-eeb4-501e-a089--f4ec0b5da74e6bf9f8395b231ed7c2c9a0d16d9da731e6b55c1708753a0e55a6"></a>

## [读取资源详情](slices/cap-read-route-read-fa194860-eeb4-501e-a089--f4ec0b5da74e6bf9f8395b231ed7c2c9a0d16d9da731e6b55c1708753a0e55a6.json)

<a id="cap-read-route-read-fa194860-eeb4-501e-a089--f4ec0b5da74e6bf9f8395b231ed7c2c9a0d16d9da731e6b55c1708753a0e55a6--interaction-0f0463c87d53a7c367aac604740a069663f09fe46e2915fcbc696537690fd236"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-92ab46dd4da673afea9c5269eb533e0312dda5fa00f03b92cfcaa2c88fc0264f) · [前端对接](tasks.md#implementation-task-2ee44d920cc7486b6c9be5b9b745baf02f8c8176a9e9cebb363619c641e09541) · [HTTP 验收](tasks.md#implementation-task-75a820839f636c023450cc5e7200d5298f2504e70fbb5edaba9c6b2276f9e471)
- **成功结果** `fa194860-eeb4-501e-a089-e48a591bc8e3` · `fa194860-eeb4-501e-a089-e48a591bc8e3.id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.signed_at` · `fa194860-eeb4-501e-a089-e48a591bc8e3.sample_id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.method`

<a id="cap-read-route-read-fa194860-eeb4-501e-a089--f4ec0b5da74e6bf9f8395b231ed7c2c9a0d16d9da731e6b55c1708753a0e55a6--interaction-0f0463c87d53a7c367aac604740a069663f09fe46e2915fcbc696537690fd236--645685d3126504cda662d0193b33fdb55908f7e5794e824f0d6a0c3bc47132a0"></a>

#### `read.context-test-commission-031519d937b3#get-20`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readContractTestCommission` · `GET /test-commissions/{contractId}`
- **场景前置** `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-fa194860-eeb4-501e-a089--f4ec0b5da74e6bf9f8395b231ed7c2c9a0d16d9da731e6b55c1708753a0e55a6--interaction-9e7d1358e098ef568659b30e34689e194751ff41364dd6938b8604b8d5cf89c9"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-92ab46dd4da673afea9c5269eb533e0312dda5fa00f03b92cfcaa2c88fc0264f) · [前端对接](tasks.md#implementation-task-2ee44d920cc7486b6c9be5b9b745baf02f8c8176a9e9cebb363619c641e09541) · [HTTP 验收](tasks.md#implementation-task-75a820839f636c023450cc5e7200d5298f2504e70fbb5edaba9c6b2276f9e471)
- **成功结果** `fa194860-eeb4-501e-a089-e48a591bc8e3` · `fa194860-eeb4-501e-a089-e48a591bc8e3.id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.signed_at` · `fa194860-eeb4-501e-a089-e48a591bc8e3.sample_id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.method`

<a id="cap-read-route-read-fa194860-eeb4-501e-a089--f4ec0b5da74e6bf9f8395b231ed7c2c9a0d16d9da731e6b55c1708753a0e55a6--interaction-9e7d1358e098ef568659b30e34689e194751ff41364dd6938b8604b8d5cf89c9--48d9847cffb296cc570db44505cc0295ed815bef804e8425cc483341245a10e3"></a>

#### `read.context-test-commission-031519d937b3#get-19`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readContractTestCommission` · `GET /test-commissions/{contractId}`
- **场景前置** `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-fe543269-5066-5b8b-a39e--aefe83acb9f8e23bccbd3768d49e3ab84bcd1668eb08c85e9b8672ed2a2401a9"></a>

## [读取资源详情](slices/cap-read-route-read-fe543269-5066-5b8b-a39e--aefe83acb9f8e23bccbd3768d49e3ab84bcd1668eb08c85e9b8672ed2a2401a9.json)

<a id="cap-read-route-read-fe543269-5066-5b8b-a39e--aefe83acb9f8e23bccbd3768d49e3ab84bcd1668eb08c85e9b8672ed2a2401a9--interaction-d9b502d5d3bad6214ac508469f098897b2a0472f82148dd59bfdd29be5ca73d7"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#run`
- **关联任务** [服务端](tasks.md#implementation-task-0c5e356084f047a5a8fd85f592a386d63eb6f8305d34cc9fb62b18496ca64009) · [前端对接](tasks.md#implementation-task-a75c72a0739b69c0d56a2c0cde43135f35dc309a1b8a57b81d9a29732576447b) · [HTTP 验收](tasks.md#implementation-task-d780c2c019337b4c3e99edd3fa266abd92505a35b16a5dc7097148df98f0102b)
- **成功结果** `fe543269-5066-5b8b-a39e-4dffe02de955` · `fe543269-5066-5b8b-a39e-4dffe02de955.id` · `fe543269-5066-5b8b-a39e-4dffe02de955.started_at` · `fe543269-5066-5b8b-a39e-4dffe02de955.expired_at`

<a id="cap-read-route-read-fe543269-5066-5b8b-a39e--aefe83acb9f8e23bccbd3768d49e3ab84bcd1668eb08c85e9b8672ed2a2401a9--interaction-d9b502d5d3bad6214ac508469f098897b2a0472f82148dd59bfdd29be5ca73d7--ca90bad5e15787da5e8323b9863de2ed394c79c02aabd0438cc95120011c1527"></a>

#### `read.context-test-commission-031519d937b3#get-21`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `readRequestLabTest` · `GET /lab-test-requests/{labTestRequestId}`
- **场景前置** `disputed-retest-flow#run`
- **资源绑定** `labTestRequestId` 来自 `disputed-retest-flow_capture_12_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`

<a id="cap-read-route-read-fe543269-5066-5b8b-a39e--aefe83acb9f8e23bccbd3768d49e3ab84bcd1668eb08c85e9b8672ed2a2401a9--interaction-f3a99b13bd5145419048ab50c82ccb35ff1f8e2f2a44dfe5386dc6132cfdf30b"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#run`
- **关联任务** [服务端](tasks.md#implementation-task-0c5e356084f047a5a8fd85f592a386d63eb6f8305d34cc9fb62b18496ca64009) · [前端对接](tasks.md#implementation-task-a75c72a0739b69c0d56a2c0cde43135f35dc309a1b8a57b81d9a29732576447b) · [HTTP 验收](tasks.md#implementation-task-d780c2c019337b4c3e99edd3fa266abd92505a35b16a5dc7097148df98f0102b)
- **成功结果** `fe543269-5066-5b8b-a39e-4dffe02de955` · `fe543269-5066-5b8b-a39e-4dffe02de955.id` · `fe543269-5066-5b8b-a39e-4dffe02de955.started_at` · `fe543269-5066-5b8b-a39e-4dffe02de955.expired_at`

<a id="cap-read-route-read-fe543269-5066-5b8b-a39e--aefe83acb9f8e23bccbd3768d49e3ab84bcd1668eb08c85e9b8672ed2a2401a9--interaction-f3a99b13bd5145419048ab50c82ccb35ff1f8e2f2a44dfe5386dc6132cfdf30b--548d0d6db3a2ae801ef644a75313ddfb018982e60b32b2392bfa3896eca357e2"></a>

#### `read.context-test-commission-031519d937b3#get-22`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `readRequestLabTest` · `GET /lab-test-requests/{labTestRequestId}`
- **场景前置** `disputed-retest-flow#run`
- **资源绑定** `labTestRequestId` 来自 `disputed-retest-flow_capture_12_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`

<a id="cap-read-route-read-from-16b25794-b3ee-5899--3a9d937b795cef79b2ffbd28e6bbc4348915d0529f05fa698bb6a3c508ae088a"></a>

## [读取资源详情](slices/cap-read-route-read-from-16b25794-b3ee-5899--3a9d937b795cef79b2ffbd28e6bbc4348915d0529f05fa698bb6a3c508ae088a.json)

<a id="cap-read-route-read-from-16b25794-b3ee-5899--3a9d937b795cef79b2ffbd28e6bbc4348915d0529f05fa698bb6a3c508ae088a--interaction-9eacdad1c7161b4510dbc169acee89c3f9734f06748f33cf1a9a5c73ae27eb51"></a>

### 读取资源详情

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `disputed-retest-flow#agreement` · `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-432580298c4a197b5e21ff8b0a866ad7f177a1441205bab0c246d272cf907d26) · [前端对接](tasks.md#implementation-task-34b8ed049144c873835b8a2bf689fc23f6cc2c400ee5c4b3cba60ca01267b3c5) · [HTTP 验收](tasks.md#implementation-task-b19b4c3334400f9bb919ce980ac584753c224d80b211103436e34c8dae8cb810)
- **成功结果** `fa194860-eeb4-501e-a089-e48a591bc8e3` · `fa194860-eeb4-501e-a089-e48a591bc8e3.id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.signed_at` · `fa194860-eeb4-501e-a089-e48a591bc8e3.sample_id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.method`

<a id="cap-read-route-read-from-16b25794-b3ee-5899--3a9d937b795cef79b2ffbd28e6bbc4348915d0529f05fa698bb6a3c508ae088a--interaction-9eacdad1c7161b4510dbc169acee89c3f9734f06748f33cf1a9a5c73ae27eb51--9a8ebfb4b004e85f2b39dd26a1d1ac9c2a3e1c09c61a1227e8b3473c934e6b90"></a>

#### `read.context-testing-qualification-031519d937b3#get-2`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `read-from-proposal.testing-offerContractTestCommission` · `GET /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **场景前置** `disputed-retest-flow#agreement` · `disputed-retest-flow-testing-qualification#qualify`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-16b25794-b3ee-5899--3a9d937b795cef79b2ffbd28e6bbc4348915d0529f05fa698bb6a3c508ae088a--interaction-c43a92777645c13f11063e04103f84c263af3682b9f6ebf61c121d8a1d935b15"></a>

### 读取资源详情

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow#agreement` · `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-432580298c4a197b5e21ff8b0a866ad7f177a1441205bab0c246d272cf907d26) · [前端对接](tasks.md#implementation-task-34b8ed049144c873835b8a2bf689fc23f6cc2c400ee5c4b3cba60ca01267b3c5) · [HTTP 验收](tasks.md#implementation-task-b19b4c3334400f9bb919ce980ac584753c224d80b211103436e34c8dae8cb810)
- **成功结果** `fa194860-eeb4-501e-a089-e48a591bc8e3` · `fa194860-eeb4-501e-a089-e48a591bc8e3.id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.signed_at` · `fa194860-eeb4-501e-a089-e48a591bc8e3.sample_id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.method`

<a id="cap-read-route-read-from-16b25794-b3ee-5899--3a9d937b795cef79b2ffbd28e6bbc4348915d0529f05fa698bb6a3c508ae088a--interaction-c43a92777645c13f11063e04103f84c263af3682b9f6ebf61c121d8a1d935b15--7280e7820b034ae29b34f57942ac64e34ccd4fb63b6e1fe82f2b6954ca12ada7"></a>

#### `read.context-testing-qualification-031519d937b3#get-1`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `read-from-proposal.testing-offerContractTestCommission` · `GET /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **场景前置** `disputed-retest-flow#agreement` · `disputed-retest-flow-testing-qualification#qualify`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-6a5c8a15-f655-55c5--0bac2fb9563fafe57f42336ca63b9eabc3ed4cea4149db64f8348d6bc8efb941"></a>

## [读取资源详情](slices/cap-read-route-read-from-6a5c8a15-f655-55c5--0bac2fb9563fafe57f42336ca63b9eabc3ed4cea4149db64f8348d6bc8efb941.json)

<a id="cap-read-route-read-from-6a5c8a15-f655-55c5--0bac2fb9563fafe57f42336ca63b9eabc3ed4cea4149db64f8348d6bc8efb941--interaction-0125145850c97f08696eb81eb1a8ad8b58c4564d20894334975cf8f0e478a0b4"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#revised` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-5b5602775af85823951c65e75af250d78b7e5ffa20ae903bf67d822b8b50f36d) · [前端对接](tasks.md#implementation-task-930d9fde8ca9f2bdf4f90ef75bc2c4c612caafe435742c80718174595806d817) · [HTTP 验收](tasks.md#implementation-task-921cb8695fd07b9695dd073096c47c9745b67f79fcf924cbfe1fc083926f10a4)
- **成功结果** `7758a1e7-2ecf-5928-aa63-3a2914fab686` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.confirmed_at` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.sample_id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.original_report_digest` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_ref` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_digest`

<a id="cap-read-route-read-from-6a5c8a15-f655-55c5--0bac2fb9563fafe57f42336ca63b9eabc3ed4cea4149db64f8348d6bc8efb941--interaction-0125145850c97f08696eb81eb1a8ad8b58c4564d20894334975cf8f0e478a0b4--76a81a1cd16e439cae42e117837b01fc7f927061c30200e3f996b7197712acb6"></a>

#### `read.context-test-commission-031519d937b3#get-9`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-request.retestConfirmationRetest` · `GET /test-commissions/{contractId}/retest/confirmation`
- **场景前置** `disputed-retest-flow#revised` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-6a5c8a15-f655-55c5--0bac2fb9563fafe57f42336ca63b9eabc3ed4cea4149db64f8348d6bc8efb941--interaction-1d01a8790e231c0eb0985d44db4139a673196c67555515f028b5d521dff58400"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#revised` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-5b5602775af85823951c65e75af250d78b7e5ffa20ae903bf67d822b8b50f36d) · [前端对接](tasks.md#implementation-task-930d9fde8ca9f2bdf4f90ef75bc2c4c612caafe435742c80718174595806d817) · [HTTP 验收](tasks.md#implementation-task-921cb8695fd07b9695dd073096c47c9745b67f79fcf924cbfe1fc083926f10a4)
- **成功结果** `7758a1e7-2ecf-5928-aa63-3a2914fab686` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.confirmed_at` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.sample_id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.original_report_digest` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_ref` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_digest`

<a id="cap-read-route-read-from-6a5c8a15-f655-55c5--0bac2fb9563fafe57f42336ca63b9eabc3ed4cea4149db64f8348d6bc8efb941--interaction-1d01a8790e231c0eb0985d44db4139a673196c67555515f028b5d521dff58400--0dfe56f30b8d9ee5bf9d3f5a1248f3dce88c947d19092612edd0521f2520e40c"></a>

#### `read.context-test-commission-031519d937b3#get-10`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-request.retestConfirmationRetest` · `GET /test-commissions/{contractId}/retest/confirmation`
- **场景前置** `disputed-retest-flow#revised` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ac006dca-d119-5d50--0d436b2d47daa8de3c0c0235a6c31057acadfbb0bedae182a45a8dcdf6c74881"></a>

## [读取资源详情](slices/cap-read-route-read-from-ac006dca-d119-5d50--0d436b2d47daa8de3c0c0235a6c31057acadfbb0bedae182a45a8dcdf6c74881.json)

<a id="cap-read-route-read-from-ac006dca-d119-5d50--0d436b2d47daa8de3c0c0235a6c31057acadfbb0bedae182a45a8dcdf6c74881--interaction-72041eac7a00cd21c21da6ab886f131ddbedda1de76314be3d1e099b046a8903"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `standard-test-report#received` · `standard-test-report#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-d75a174128882fc9d0ec48813fa8ca63074fec647e2f658384b043e458a94dc0) · [前端对接](tasks.md#implementation-task-26021087c6057be75ac32f526487b5b0c7c2fbe82f72f8ae86e7b7865cc4bb47) · [HTTP 验收](tasks.md#implementation-task-6e2faa602e185343de483f13f77b297a700c978745d8794d64dbcbddb8c455ce)
- **成功结果** `d94d3c23-9021-58bc-ace3-6f6a702c80bd` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.id` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.confirmed_at` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.original_report_digest`

<a id="cap-read-route-read-from-ac006dca-d119-5d50--0d436b2d47daa8de3c0c0235a6c31057acadfbb0bedae182a45a8dcdf6c74881--interaction-72041eac7a00cd21c21da6ab886f131ddbedda1de76314be3d1e099b046a8903--f0a7f543c9dabb36db6c2d9091713418ba169f5ac3491975f5f385e2d5b02aeb"></a>

#### `read.context-test-commission-ad5ea09d5305#get-4`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-request.report-deliveryConfirmationReportDelivery` · `GET /test-commissions/{contractId}/report-delivery/confirmation`
- **场景前置** `standard-test-report#received` · `standard-test-report#agreement`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ac006dca-d119-5d50--0d436b2d47daa8de3c0c0235a6c31057acadfbb0bedae182a45a8dcdf6c74881--interaction-d1c300daf1e6d1246bbd5253668db7c49dd08a057bcd00dcb9928a8f87de1f93"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#received` · `standard-test-report#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-d75a174128882fc9d0ec48813fa8ca63074fec647e2f658384b043e458a94dc0) · [前端对接](tasks.md#implementation-task-26021087c6057be75ac32f526487b5b0c7c2fbe82f72f8ae86e7b7865cc4bb47) · [HTTP 验收](tasks.md#implementation-task-6e2faa602e185343de483f13f77b297a700c978745d8794d64dbcbddb8c455ce)
- **成功结果** `d94d3c23-9021-58bc-ace3-6f6a702c80bd` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.id` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.confirmed_at` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.original_report_digest`

<a id="cap-read-route-read-from-ac006dca-d119-5d50--0d436b2d47daa8de3c0c0235a6c31057acadfbb0bedae182a45a8dcdf6c74881--interaction-d1c300daf1e6d1246bbd5253668db7c49dd08a057bcd00dcb9928a8f87de1f93--7e28b2a8f701940158ea2a8a98f3a76ce5b1cdbd56e7d863799b5cf29cc97fdc"></a>

#### `read.context-test-commission-ad5ea09d5305#get-3`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-request.report-deliveryConfirmationReportDelivery` · `GET /test-commissions/{contractId}/report-delivery/confirmation`
- **场景前置** `standard-test-report#received` · `standard-test-report#agreement`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ce85d33e-f6f0-5987--79f3f5e4c2e875a63ef4e68476ebdf97c872e32a8079f78fef70975ca8f3f819"></a>

## [读取资源详情](slices/cap-read-route-read-from-ce85d33e-f6f0-5987--79f3f5e4c2e875a63ef4e68476ebdf97c872e32a8079f78fef70975ca8f3f819.json)

<a id="cap-read-route-read-from-ce85d33e-f6f0-5987--79f3f5e4c2e875a63ef4e68476ebdf97c872e32a8079f78fef70975ca8f3f819--interaction-15119d434e9f936305424cd37a2d10ff39f2c02b82a4834eafa280885d19da0d"></a>

### 读取资源详情

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-ef928a6a65bbf8763955026f245f69f2d8fe3647e53aac1156e404ab8311676b) · [前端对接](tasks.md#implementation-task-f4b2db2c867062ca192e4995d5ad2a912d6157697f8d9b4c309ed5c2e47c030b) · [HTTP 验收](tasks.md#implementation-task-a1ffadaaa4bb6644b56ef17873df2e9c5383933dfbf8dfd5d43dfdba5af245e4)
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`

<a id="cap-read-route-read-from-ce85d33e-f6f0-5987--79f3f5e4c2e875a63ef4e68476ebdf97c872e32a8079f78fef70975ca8f3f819--interaction-15119d434e9f936305424cd37a2d10ff39f2c02b82a4834eafa280885d19da0d--deab9093fc8dd836ad301e7e7771a8a298d4c03616f623bb6d5425dba5eca9f0"></a>

#### `read.context-testing-qualification-cdce9c428800#get-4`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `read-from-rfp.testing-inquiryProposalTestingOffer` · `GET /testing-inquiries/{inquiryId}/testing-offer`
- **场景前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow-testing-qualification#qualify`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow-testing-qualification_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ce85d33e-f6f0-5987--79f3f5e4c2e875a63ef4e68476ebdf97c872e32a8079f78fef70975ca8f3f819--interaction-57b3feb4d716dbf0d96ef05d1efc9f1bfafbcf6c809d151dce8a29cec44cb990"></a>

### 读取资源详情

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow-testing-qualification#qualify`
- **关联任务** [服务端](tasks.md#implementation-task-ef928a6a65bbf8763955026f245f69f2d8fe3647e53aac1156e404ab8311676b) · [前端对接](tasks.md#implementation-task-f4b2db2c867062ca192e4995d5ad2a912d6157697f8d9b4c309ed5c2e47c030b) · [HTTP 验收](tasks.md#implementation-task-a1ffadaaa4bb6644b56ef17873df2e9c5383933dfbf8dfd5d43dfdba5af245e4)
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`

<a id="cap-read-route-read-from-ce85d33e-f6f0-5987--79f3f5e4c2e875a63ef4e68476ebdf97c872e32a8079f78fef70975ca8f3f819--interaction-57b3feb4d716dbf0d96ef05d1efc9f1bfafbcf6c809d151dce8a29cec44cb990--d51a6b1ba3562efa44126fe0a7ea4bd87c2f8239ff18c492a90f3c88c00b4644"></a>

#### `read.context-testing-qualification-cdce9c428800#get-3`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `read-from-rfp.testing-inquiryProposalTestingOffer` · `GET /testing-inquiries/{inquiryId}/testing-offer`
- **场景前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow-testing-qualification#qualify`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow-testing-qualification_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-d8b8a3d0-7890-5661--2f48304bbcdbd933aa241f718ea42f09c7a1eea48827702b4800fa0253ab9ec7"></a>

## [读取资源详情](slices/cap-read-route-read-from-d8b8a3d0-7890-5661--2f48304bbcdbd933aa241f718ea42f09c7a1eea48827702b4800fa0253ab9ec7.json)

<a id="cap-read-route-read-from-d8b8a3d0-7890-5661--2f48304bbcdbd933aa241f718ea42f09c7a1eea48827702b4800fa0253ab9ec7--interaction-03eae25a6c9490c2e82fe27e0f681fdf92ed0c40c06101d63282b56fd742ed4c"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#custody` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-eb622565d056d3178829b13d9b490f698070f1c78b5c480c8251a8fff6c44b07) · [前端对接](tasks.md#implementation-task-e6e2721789022ad93502ecd77017bcf177548c7d534994bc3a9d8f9c970883c1) · [HTTP 验收](tasks.md#implementation-task-15f9b447729bb61437173dc22aa48aa40311a3220f18b6ef9a27b09ce905429f)
- **成功结果** `1d4cb15f-bdd8-5718-a974-4432732efbf3` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.confirmed_at` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.sample_id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.seal_ref`

<a id="cap-read-route-read-from-d8b8a3d0-7890-5661--2f48304bbcdbd933aa241f718ea42f09c7a1eea48827702b4800fa0253ab9ec7--interaction-03eae25a6c9490c2e82fe27e0f681fdf92ed0c40c06101d63282b56fd742ed4c--0a7d113aae3665dccc3200e8fd1a6a398c59ac134195c51b9329a2022198990b"></a>

#### `read.context-test-commission-031519d937b3#get-12`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-request.sample-handoffConfirmationSampleHandoff` · `GET /test-commissions/{contractId}/sample-handoff/confirmation`
- **场景前置** `disputed-retest-flow#custody` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-d8b8a3d0-7890-5661--2f48304bbcdbd933aa241f718ea42f09c7a1eea48827702b4800fa0253ab9ec7--interaction-0796c3c3d35c026f014426f3a20605e6cddd84f6eef37f0a2a7893f309d0c3b8"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#custody` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-eb622565d056d3178829b13d9b490f698070f1c78b5c480c8251a8fff6c44b07) · [前端对接](tasks.md#implementation-task-e6e2721789022ad93502ecd77017bcf177548c7d534994bc3a9d8f9c970883c1) · [HTTP 验收](tasks.md#implementation-task-15f9b447729bb61437173dc22aa48aa40311a3220f18b6ef9a27b09ce905429f)
- **成功结果** `1d4cb15f-bdd8-5718-a974-4432732efbf3` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.confirmed_at` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.sample_id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.seal_ref`

<a id="cap-read-route-read-from-d8b8a3d0-7890-5661--2f48304bbcdbd933aa241f718ea42f09c7a1eea48827702b4800fa0253ab9ec7--interaction-0796c3c3d35c026f014426f3a20605e6cddd84f6eef37f0a2a7893f309d0c3b8--eb0f162497243e4703aaba8b5a4a0653cf148bf5384da4742b2047a463393117"></a>

#### `read.context-test-commission-031519d937b3#get-11`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-request.sample-handoffConfirmationSampleHandoff` · `GET /test-commissions/{contractId}/sample-handoff/confirmation`
- **场景前置** `disputed-retest-flow#custody` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--1fb4f773e35a531213050890fce823703343d9d025adf26a45e8b669f9ce7ba7"></a>

## [读取资源详情](slices/cap-read-route-read-from-fa194860-eeb4-501e--1fb4f773e35a531213050890fce823703343d9d025adf26a45e8b669f9ce7ba7.json)

<a id="cap-read-route-read-from-fa194860-eeb4-501e--1fb4f773e35a531213050890fce823703343d9d025adf26a45e8b669f9ce7ba7--interaction-791d66e9d0e7c4ac3d40a4631aa0b9ff903234f22c295b0249b28b2edc065832"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `standard-test-report#deliver` · `standard-test-report#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-cc545facba8b805ec016f6703719f76d5ee8b5cc7619b943b669725957638126) · [前端对接](tasks.md#implementation-task-a93acc1c79258053ec2f72005220b0591d9797858a551f4b489cff6031f2115f) · [HTTP 验收](tasks.md#implementation-task-7b530ca2262f094cacb00fe18878d9d3d977ff7d0ade961ecd6116ea1921daef)
- **成功结果** `ac006dca-d119-5d50-a69a-bb49b604d085` · `ac006dca-d119-5d50-a69a-bb49b604d085.id` · `ac006dca-d119-5d50-a69a-bb49b604d085.started_at` · `ac006dca-d119-5d50-a69a-bb49b604d085.expired_at`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--1fb4f773e35a531213050890fce823703343d9d025adf26a45e8b669f9ce7ba7--interaction-791d66e9d0e7c4ac3d40a4631aa0b9ff903234f22c295b0249b28b2edc065832--9fa6fe43d1e74cc57d354e709fe670dafc3bbccc55e0bb853419ce2a6d374dfc"></a>

#### `read.context-test-commission-ad5ea09d5305#get-2`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-contract.test-commissionRequestReportDelivery` · `GET /test-commissions/{contractId}/report-delivery`
- **场景前置** `standard-test-report#deliver` · `standard-test-report#agreement`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--1fb4f773e35a531213050890fce823703343d9d025adf26a45e8b669f9ce7ba7--interaction-a8bfa99840fe3b1fef4dc5df038fa3da5a0ec2566970bfb09b5549881e0d5cc6"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#deliver` · `standard-test-report#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-cc545facba8b805ec016f6703719f76d5ee8b5cc7619b943b669725957638126) · [前端对接](tasks.md#implementation-task-a93acc1c79258053ec2f72005220b0591d9797858a551f4b489cff6031f2115f) · [HTTP 验收](tasks.md#implementation-task-7b530ca2262f094cacb00fe18878d9d3d977ff7d0ade961ecd6116ea1921daef)
- **成功结果** `ac006dca-d119-5d50-a69a-bb49b604d085` · `ac006dca-d119-5d50-a69a-bb49b604d085.id` · `ac006dca-d119-5d50-a69a-bb49b604d085.started_at` · `ac006dca-d119-5d50-a69a-bb49b604d085.expired_at`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--1fb4f773e35a531213050890fce823703343d9d025adf26a45e8b669f9ce7ba7--interaction-a8bfa99840fe3b1fef4dc5df038fa3da5a0ec2566970bfb09b5549881e0d5cc6--48453e956c5a461a13644fd7fd0267cc013ee9b9e6f8dd2289508f6e7dd1cc64"></a>

#### `read.context-test-commission-ad5ea09d5305#get-1`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-contract.test-commissionRequestReportDelivery` · `GET /test-commissions/{contractId}/report-delivery`
- **场景前置** `standard-test-report#deliver` · `standard-test-report#agreement`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--6fb6f530c0eb84a34f1702c2cee32ec04fc212de8986f033d245e76f55c92876"></a>

## [读取资源详情](slices/cap-read-route-read-from-fa194860-eeb4-501e--6fb6f530c0eb84a34f1702c2cee32ec04fc212de8986f033d245e76f55c92876.json)

<a id="cap-read-route-read-from-fa194860-eeb4-501e--6fb6f530c0eb84a34f1702c2cee32ec04fc212de8986f033d245e76f55c92876--interaction-c392a4c543216646a1b2b487e38d00103a2bf4f287fb40b6652ac657719c750e"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#retest` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-7ad0ebff398e038418643cf2866ae2f9aededa399ddf00e1b2905a82a211a126) · [前端对接](tasks.md#implementation-task-b9306ef75c89def66c47b3eff9c8ed4f05284c315ea850ec223c37875f1eb6b5) · [HTTP 验收](tasks.md#implementation-task-0d9b494f69d51316dc867dc4fbe88065d6656f24b7952ba0ba1503d91607dfde)
- **成功结果** `6a5c8a15-f655-55c5-a295-2add0a454156` · `6a5c8a15-f655-55c5-a295-2add0a454156.id` · `6a5c8a15-f655-55c5-a295-2add0a454156.started_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.expired_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.sample_id` · `6a5c8a15-f655-55c5-a295-2add0a454156.reason`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--6fb6f530c0eb84a34f1702c2cee32ec04fc212de8986f033d245e76f55c92876--interaction-c392a4c543216646a1b2b487e38d00103a2bf4f287fb40b6652ac657719c750e--a1308492534b462ab424be8daf959df4c4b7a9cf459246c0cff146c090a2117e"></a>

#### `read.context-test-commission-031519d937b3#get-3`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-contract.test-commissionRequestRetest` · `GET /test-commissions/{contractId}/retest`
- **场景前置** `disputed-retest-flow#retest` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--6fb6f530c0eb84a34f1702c2cee32ec04fc212de8986f033d245e76f55c92876--interaction-cac75a53029c184c4d7e6eac32cc4d6d0d3bbd699ba43e8b8154ba8e78b6fa1a"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#retest` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-7ad0ebff398e038418643cf2866ae2f9aededa399ddf00e1b2905a82a211a126) · [前端对接](tasks.md#implementation-task-b9306ef75c89def66c47b3eff9c8ed4f05284c315ea850ec223c37875f1eb6b5) · [HTTP 验收](tasks.md#implementation-task-0d9b494f69d51316dc867dc4fbe88065d6656f24b7952ba0ba1503d91607dfde)
- **成功结果** `6a5c8a15-f655-55c5-a295-2add0a454156` · `6a5c8a15-f655-55c5-a295-2add0a454156.id` · `6a5c8a15-f655-55c5-a295-2add0a454156.started_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.expired_at` · `6a5c8a15-f655-55c5-a295-2add0a454156.sample_id` · `6a5c8a15-f655-55c5-a295-2add0a454156.reason`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--6fb6f530c0eb84a34f1702c2cee32ec04fc212de8986f033d245e76f55c92876--interaction-cac75a53029c184c4d7e6eac32cc4d6d0d3bbd699ba43e8b8154ba8e78b6fa1a--76875ca6a28338b85052339b354028115ab13ff7895ad87408abd4aa17e62ffa"></a>

#### `read.context-test-commission-031519d937b3#get-4`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-contract.test-commissionRequestRetest` · `GET /test-commissions/{contractId}/retest`
- **场景前置** `disputed-retest-flow#retest` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--957e19bd0c16da309ce0103519f121d79546cb491cd84abf679fa6c5f3976121"></a>

## [读取资源详情](slices/cap-read-route-read-from-fa194860-eeb4-501e--957e19bd0c16da309ce0103519f121d79546cb491cd84abf679fa6c5f3976121.json)

<a id="cap-read-route-read-from-fa194860-eeb4-501e--957e19bd0c16da309ce0103519f121d79546cb491cd84abf679fa6c5f3976121--interaction-3ddeecef8ae33c6a5e5cc07b97089db360dc6b21fdb3607d0afdcb7be8c72113"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-1e40c79b0007416f2614dda6cdb9ffc241b0fe845e4552c647f2faf5d598669a) · [前端对接](tasks.md#implementation-task-eaff359f06b58a33e3cc3e9887696c8143f099c19f1c9f928e4c770ce01655de) · [HTTP 验收](tasks.md#implementation-task-c048669ca2449b1e6cc23751a121aca0cb045f53c3bd5fb6b13f03cd1202175d)
- **成功结果** `d8b8a3d0-7890-5661-a81c-ffba7a61582a` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.id` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.started_at` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.expired_at`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--957e19bd0c16da309ce0103519f121d79546cb491cd84abf679fa6c5f3976121--interaction-3ddeecef8ae33c6a5e5cc07b97089db360dc6b21fdb3607d0afdcb7be8c72113--8da988b0282a990eae15a97bf04818cbc835a7477555ad7ee8fe9ee1fd48bae6"></a>

#### `read.context-test-commission-031519d937b3#get-6`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-contract.test-commissionRequestSampleHandoff` · `GET /test-commissions/{contractId}/sample-handoff`
- **场景前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--957e19bd0c16da309ce0103519f121d79546cb491cd84abf679fa6c5f3976121--interaction-cb9b156deaa9708e3f87a483e5863a620b343dc56b3d39986cb987cc364bfa38"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-1e40c79b0007416f2614dda6cdb9ffc241b0fe845e4552c647f2faf5d598669a) · [前端对接](tasks.md#implementation-task-eaff359f06b58a33e3cc3e9887696c8143f099c19f1c9f928e4c770ce01655de) · [HTTP 验收](tasks.md#implementation-task-c048669ca2449b1e6cc23751a121aca0cb045f53c3bd5fb6b13f03cd1202175d)
- **成功结果** `d8b8a3d0-7890-5661-a81c-ffba7a61582a` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.id` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.started_at` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.expired_at`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--957e19bd0c16da309ce0103519f121d79546cb491cd84abf679fa6c5f3976121--interaction-cb9b156deaa9708e3f87a483e5863a620b343dc56b3d39986cb987cc364bfa38--18e7e0dcd74ab9b3d4453ad99883338ca02f381fab8bd9c8264e53d93caacf3c"></a>

#### `read.context-test-commission-031519d937b3#get-5`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-contract.test-commissionRequestSampleHandoff` · `GET /test-commissions/{contractId}/sample-handoff`
- **场景前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--fa0843a14bc51c0380024977c6c82df1558d477a0e3b1b816125c8be4c48393f"></a>

## [读取资源详情](slices/cap-read-route-read-from-fa194860-eeb4-501e--fa0843a14bc51c0380024977c6c82df1558d477a0e3b1b816125c8be4c48393f.json)

<a id="cap-read-route-read-from-fa194860-eeb4-501e--fa0843a14bc51c0380024977c6c82df1558d477a0e3b1b816125c8be4c48393f--interaction-1bc4750e75342d9c066a3752b826aaa3f5ae5d1d4a7e0a33faa924d7f9a2258a"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#run` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-9f940cb6ce4963e9c43da25828980df903016b5aa52a474f8bf8a9a3cdd5f93e) · [前端对接](tasks.md#implementation-task-4f66c64ac9d4ed6660d08ee5de320a84130ae50fbad538d69830731363677edf) · [HTTP 验收](tasks.md#implementation-task-8a15fe50b2f7dc56238e62ef2a355c22d510d76b6b1d504c57ba59e4e439a65f)
- **成功结果** `fe543269-5066-5b8b-a39e-4dffe02de955` · `fe543269-5066-5b8b-a39e-4dffe02de955.id` · `fe543269-5066-5b8b-a39e-4dffe02de955.started_at` · `fe543269-5066-5b8b-a39e-4dffe02de955.expired_at`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--fa0843a14bc51c0380024977c6c82df1558d477a0e3b1b816125c8be4c48393f--interaction-1bc4750e75342d9c066a3752b826aaa3f5ae5d1d4a7e0a33faa924d7f9a2258a--dbc234ca23d0fbc115e5a1f8257743071f53046e076c7338a41986a607abbe74"></a>

#### `read.context-test-commission-031519d937b3#get-2`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-contract.test-commissionRequestLabTest` · `GET /test-commissions/{contractId}/lab-test`
- **场景前置** `disputed-retest-flow#run` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--fa0843a14bc51c0380024977c6c82df1558d477a0e3b1b816125c8be4c48393f--interaction-9be53a61bf6ca085c3896f33c6f1a40f9812fb8fc6776671a1a8636d1435ca33"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#run` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-9f940cb6ce4963e9c43da25828980df903016b5aa52a474f8bf8a9a3cdd5f93e) · [前端对接](tasks.md#implementation-task-4f66c64ac9d4ed6660d08ee5de320a84130ae50fbad538d69830731363677edf) · [HTTP 验收](tasks.md#implementation-task-8a15fe50b2f7dc56238e62ef2a355c22d510d76b6b1d504c57ba59e4e439a65f)
- **成功结果** `fe543269-5066-5b8b-a39e-4dffe02de955` · `fe543269-5066-5b8b-a39e-4dffe02de955.id` · `fe543269-5066-5b8b-a39e-4dffe02de955.started_at` · `fe543269-5066-5b8b-a39e-4dffe02de955.expired_at`

<a id="cap-read-route-read-from-fa194860-eeb4-501e--fa0843a14bc51c0380024977c6c82df1558d477a0e3b1b816125c8be4c48393f--interaction-9be53a61bf6ca085c3896f33c6f1a40f9812fb8fc6776671a1a8636d1435ca33--3e2a75e5e7050c3e32584ed8fb5d58c1498e65d1cd805eb511c217546a147bfb"></a>

#### `read.context-test-commission-031519d937b3#get-1`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-contract.test-commissionRequestLabTest` · `GET /test-commissions/{contractId}/lab-test`
- **场景前置** `disputed-retest-flow#run` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`

<a id="cap-read-route-read-from-fe543269-5066-5b8b--240be478587627acdd5b9a02582d845e2fce97efac5dd7e12efcdddc8ceb3ebc"></a>

## [读取资源详情](slices/cap-read-route-read-from-fe543269-5066-5b8b--240be478587627acdd5b9a02582d845e2fce97efac5dd7e12efcdddc8ceb3ebc.json)

<a id="cap-read-route-read-from-fe543269-5066-5b8b--240be478587627acdd5b9a02582d845e2fce97efac5dd7e12efcdddc8ceb3ebc--interaction-46e3628115b11f461a5fb82a88261b98aac8b817399cd433b96641e7037a6d6f"></a>

### 读取资源详情

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#report` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-9a047d3f6e85ff6fea1e32a95bd7719acfa640ea5c28dac352efe5d6683aa427) · [前端对接](tasks.md#implementation-task-a07c3b3b4ff3247d33e91c6b7394942232dcdc1a017649d4533b003582b71d46) · [HTTP 验收](tasks.md#implementation-task-88ab7d7c51ccfcd86e272d0db0d2d30c3fb31baf3e7b2a2b24ca6953f4f50716)
- **成功结果** `0bff6309-0088-59da-a973-aa5ac9740f24` · `0bff6309-0088-59da-a973-aa5ac9740f24.id` · `0bff6309-0088-59da-a973-aa5ac9740f24.confirmed_at` · `0bff6309-0088-59da-a973-aa5ac9740f24.sample_id` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_ref` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_digest`

<a id="cap-read-route-read-from-fe543269-5066-5b8b--240be478587627acdd5b9a02582d845e2fce97efac5dd7e12efcdddc8ceb3ebc--interaction-46e3628115b11f461a5fb82a88261b98aac8b817399cd433b96641e7037a6d6f--d76a639a9c5d8b90d7914d99abfddaef0d1cc73d3c0970a5ef02855741d9c174"></a>

#### `read.context-test-commission-031519d937b3#get-8`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `read-from-request.lab-testConfirmationLabTest` · `GET /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `disputed-retest-flow#report` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-fe543269-5066-5b8b--240be478587627acdd5b9a02582d845e2fce97efac5dd7e12efcdddc8ceb3ebc--interaction-ca0f10ae1344018490b232ef2d9a5820612f1028bc0b7d84ba18c97a0a407764"></a>

### 读取资源详情

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#report` · `disputed-retest-flow#agreement`
- **关联任务** [服务端](tasks.md#implementation-task-9a047d3f6e85ff6fea1e32a95bd7719acfa640ea5c28dac352efe5d6683aa427) · [前端对接](tasks.md#implementation-task-a07c3b3b4ff3247d33e91c6b7394942232dcdc1a017649d4533b003582b71d46) · [HTTP 验收](tasks.md#implementation-task-88ab7d7c51ccfcd86e272d0db0d2d30c3fb31baf3e7b2a2b24ca6953f4f50716)
- **成功结果** `0bff6309-0088-59da-a973-aa5ac9740f24` · `0bff6309-0088-59da-a973-aa5ac9740f24.id` · `0bff6309-0088-59da-a973-aa5ac9740f24.confirmed_at` · `0bff6309-0088-59da-a973-aa5ac9740f24.sample_id` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_ref` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_digest`

<a id="cap-read-route-read-from-fe543269-5066-5b8b--240be478587627acdd5b9a02582d845e2fce97efac5dd7e12efcdddc8ceb3ebc--interaction-ca0f10ae1344018490b232ef2d9a5820612f1028bc0b7d84ba18c97a0a407764--8b9d3232c138de31923057e18f9ea8457d6ad3b9d5271a16e8971484d4fab4f5"></a>

#### `read.context-test-commission-031519d937b3#get-7`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `read-from-request.lab-testConfirmationLabTest` · `GET /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `disputed-retest-flow#report` · `disputed-retest-flow#agreement`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d"></a>

## [登记签发检测报告](slices/cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d.json)

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-0ca96e974039b704a28b7d4cb141c8ab35657fe51465d1799424ef69992ff798"></a>

### 实验室回调网关签发检测报告，委托方从任务的结果链接读取报告。

- **角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **业务前置** `standard-test-report#run`
- **关联任务** [服务端](tasks.md#implementation-task-e5ec71993645b24505ff4db475a7f4447d6521ad3fc80984090eedae6502cdda) · [前端对接](tasks.md#implementation-task-47f316dbf47fa2b546d66fd242cd2c667a35c89ad99a38504bf7e82f8efcc788) · [HTTP 验收](tasks.md#implementation-task-6d7cfcaba28e222ca481a978fc9bee415c5e32df8f2e36ae598d5e4f5a3110e6)
- **输入责任** `report_ref` · `user` · `id` · 必填
- **输入责任** `report_digest` · `user` · `string` · 必填
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `0bff6309-0088-59da-a973-aa5ac9740f24` · `0bff6309-0088-59da-a973-aa5ac9740f24.id` · `0bff6309-0088-59da-a973-aa5ac9740f24.confirmed_at` · `0bff6309-0088-59da-a973-aa5ac9740f24.sample_id` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_ref` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_digest`

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-0ca96e974039b704a28b7d4cb141c8ab35657fe51465d1799424ef69992ff798--ef294fe4d4908ce7b0f04d3a3fdfc56cd83ca5a387e449ed43503f86ab55759c"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#report`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationLabTest` · `POST /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `standard-test-report#run`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **请求示例** `report_digest` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `report_ref` = `"report-3133"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-report-delivery` · `ev:request-retest`
- **详情读取** `GET /lab-test-confirmations/{labTestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T09:00:00Z"` · `$["id"]` = `"standard-test-report-report"` · `$["report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_ref"]` = `"report-3133"` · `$["sample_id"]` = `"fixture-unit-2030"`

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-0ca96e974039b704a28b7d4cb141c8ab35657fe51465d1799424ef69992ff798--c664416a866a519599933385150a6ad88abd49d089b1938adcfc4571b3ffe6a5"></a>

#### `standard-test-report#report`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationLabTest` · `POST /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `standard-test-report#run`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `report_digest` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `report_ref` = `"report-3133"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-report-delivery` · `ev:request-retest`
- **详情读取** `GET /lab-test-confirmations/{labTestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T09:00:00Z"` · `$["id"]` = `"standard-test-report-report"` · `$["report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_ref"]` = `"report-3133"` · `$["sample_id"]` = `"fixture-unit-2030"`

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-3d2cda9ebea88b020af083608adc9b8baed155a1ed183d55e3fd51de2384e136"></a>

### 实验室回调网关签发检测报告，委托方从任务的结果链接读取报告。

- **角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **业务前置** `disputed-retest-flow#run`
- **关联任务** [服务端](tasks.md#implementation-task-e5ec71993645b24505ff4db475a7f4447d6521ad3fc80984090eedae6502cdda) · [前端对接](tasks.md#implementation-task-47f316dbf47fa2b546d66fd242cd2c667a35c89ad99a38504bf7e82f8efcc788) · [HTTP 验收](tasks.md#implementation-task-6d7cfcaba28e222ca481a978fc9bee415c5e32df8f2e36ae598d5e4f5a3110e6)
- **输入责任** `report_ref` · `user` · `id` · 必填
- **输入责任** `report_digest` · `user` · `string` · 必填
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `0bff6309-0088-59da-a973-aa5ac9740f24` · `0bff6309-0088-59da-a973-aa5ac9740f24.id` · `0bff6309-0088-59da-a973-aa5ac9740f24.confirmed_at` · `0bff6309-0088-59da-a973-aa5ac9740f24.sample_id` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_ref` · `0bff6309-0088-59da-a973-aa5ac9740f24.report_digest`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/report_digest` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-3d2cda9ebea88b020af083608adc9b8baed155a1ed183d55e3fd51de2384e136--dd2cf6ac359d7bcf4ea7cce7741d85b66c1069a1a97ebb1fd9b3344b7dbffd3c"></a>

#### `disputed-retest-flow#report`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationLabTest` · `POST /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `disputed-retest-flow#run`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `report_digest` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `report_ref` = `"report-3133"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-report-delivery` · `ev:request-retest`
- **详情读取** `GET /lab-test-confirmations/{labTestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-report"` · `$["report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_ref"]` = `"report-3133"` · `$["sample_id"]` = `"fixture-unit-2030"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/sample_id` · `HTTP 422` `input.invalid` `/report_digest` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-3d2cda9ebea88b020af083608adc9b8baed155a1ed183d55e3fd51de2384e136--b8a373f7b1fe8fbe0c41382a736967a94ccc7d3e0fdafcf42d16ff2cd9bdad0b"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#report`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationLabTest` · `POST /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `disputed-retest-flow#run`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `report_digest` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `report_ref` = `"report-3133"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-report-delivery` · `ev:request-retest`
- **详情读取** `GET /lab-test-confirmations/{labTestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-report"` · `$["report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_ref"]` = `"report-3133"` · `$["sample_id"]` = `"fixture-unit-2030"`

<a id="cap-write-route-confirm-0bff6309-0088-59da-a-9225019fcc305c30cd625d946b1fd74eb05583c38e060ce703a34e571ba6e48d--interaction-3d2cda9ebea88b020af083608adc9b8baed155a1ed183d55e3fd51de2384e136--7daf9285b6e943b6ce6c8538c5fab9d348c48c3252a5dff5064395512c481fa6"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#report`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationLabTest` · `POST /test-commissions/{contractId}/lab-test/confirmation`
- **场景前置** `disputed-retest-flow#run`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `report_digest` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `report_ref` = `"report-3133"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-report-delivery` · `ev:request-retest`
- **详情读取** `GET /lab-test-confirmations/{labTestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-report"` · `$["report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_ref"]` = `"report-3133"` · `$["sample_id"]` = `"fixture-unit-2030"`

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c"></a>

## [登记采样交接凭证](slices/cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c.json)

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-12e0550777e993aa5965f9831fe599fb8e995182758b704b8708d6e3d825833c"></a>

### 实验室按清单查对样品并登记封签。

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#custody#discover`
- **关联任务** [服务端](tasks.md#implementation-task-b2bd7e92e9966bc6cf295098e724bd8276322a86b5c4ae826ce3a7d363fc2832) · [前端对接](tasks.md#implementation-task-7fc2795523867997ac92e25eb58898535a843e99b1d349f279bc64345b00ee8e) · [HTTP 验收](tasks.md#implementation-task-7574dd3e56300e096238bccb21d82b61c87a760c9c9d5b2cd7063e8427f02fc6)
- **输入责任** `seal_ref` · `user` · `id` · 必填
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1d4cb15f-bdd8-5718-a974-4432732efbf3` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.confirmed_at` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.sample_id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.seal_ref`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/seal_ref` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-12e0550777e993aa5965f9831fe599fb8e995182758b704b8708d6e3d825833c--eb9a5bd6c43289a037c29c849876c77b2e2a9e3aeca3d34eab77a1c06d210252"></a>

#### `disputed-retest-flow#custody`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `confirmConfirmationSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff/confirmation`
- **入口资格** 从 `disputed-retest-flow#custody#discover` 提供的当前关系 `ev:confirm-sample-handoff` 进入
- **场景前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#custody#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `seal_ref` = `"seal-334"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-lab-test`
- **详情读取** `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-custody"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["seal_ref"]` = `"seal-334"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/sample_id` · `HTTP 422` `input.invalid` `/seal_ref` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-12e0550777e993aa5965f9831fe599fb8e995182758b704b8708d6e3d825833c--640fe372c108b4071e61808a3f7f13fcd874a6627b7771d464761919f6b85be9"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#custody`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `confirmConfirmationSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff/confirmation`
- **入口资格** 从 `disputed-retest-flow#custody#discover` 提供的当前关系 `ev:confirm-sample-handoff` 进入
- **场景前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#custody#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `seal_ref` = `"seal-334"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-lab-test`
- **详情读取** `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-custody"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["seal_ref"]` = `"seal-334"`

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-12e0550777e993aa5965f9831fe599fb8e995182758b704b8708d6e3d825833c--bea0755ab2370908a4db09e6f9b14279af5268cb2c22e27a8e86f574cce5af6b"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#custody`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `confirmConfirmationSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff/confirmation`
- **入口资格** 从 `disputed-retest-flow#custody#discover` 提供的当前关系 `ev:confirm-sample-handoff` 进入
- **场景前置** `disputed-retest-flow#handoff` · `disputed-retest-flow#custody#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `seal_ref` = `"seal-334"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-lab-test`
- **详情读取** `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-custody"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["seal_ref"]` = `"seal-334"`

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-1feb5e5bc5f77b0036a41f7352b8f0b4905840fd7586cf10a679ba4d37e2b659"></a>

### 实验室按清单查对样品并登记封签。

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `standard-test-report#handoff` · `standard-test-report#custody#discover`
- **关联任务** [服务端](tasks.md#implementation-task-b2bd7e92e9966bc6cf295098e724bd8276322a86b5c4ae826ce3a7d363fc2832) · [前端对接](tasks.md#implementation-task-7fc2795523867997ac92e25eb58898535a843e99b1d349f279bc64345b00ee8e) · [HTTP 验收](tasks.md#implementation-task-7574dd3e56300e096238bccb21d82b61c87a760c9c9d5b2cd7063e8427f02fc6)
- **输入责任** `seal_ref` · `user` · `id` · 必填
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1d4cb15f-bdd8-5718-a974-4432732efbf3` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.confirmed_at` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.sample_id` · `1d4cb15f-bdd8-5718-a974-4432732efbf3.seal_ref`

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-1feb5e5bc5f77b0036a41f7352b8f0b4905840fd7586cf10a679ba4d37e2b659--fa5ede5b647ae3862eb2289c661ca195c1dbbc5aeb858bb952d0841009661041"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#custody`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `confirmConfirmationSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff/confirmation`
- **入口资格** 从 `standard-test-report#custody#discover` 提供的当前关系 `ev:confirm-sample-handoff` 进入
- **场景前置** `standard-test-report#handoff` · `standard-test-report#custody#discover`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **请求示例** `seal_ref` = `"seal-334"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-lab-test`
- **详情读取** `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"standard-test-report-custody"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["seal_ref"]` = `"seal-334"`

<a id="cap-write-route-confirm-1d4cb15f-bdd8-5718-a-38e7db65ac3e0d743076196372c167fbdbc9ce214b7ae2d64c2a31b69dc3a55c--interaction-1feb5e5bc5f77b0036a41f7352b8f0b4905840fd7586cf10a679ba4d37e2b659--5d1ab35386f2cd49ed510e586c9ef567b9b4321323e6f69a767457e28f3dd9dd"></a>

#### `standard-test-report#custody`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `confirmConfirmationSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff/confirmation`
- **入口资格** 从 `standard-test-report#custody#discover` 提供的当前关系 `ev:confirm-sample-handoff` 进入
- **场景前置** `standard-test-report#handoff` · `standard-test-report#custody#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `seal_ref` = `"seal-334"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-lab-test`
- **详情读取** `GET /sample-handoff-confirmations/{sampleHandoffConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"standard-test-report-custody"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["seal_ref"]` = `"seal-334"`

<a id="cap-write-route-confirm-7758a1e7-2ecf-5928-a-e9753cc36a8fa0a7b097f9ed0cba8b7f66a9c5a45ae88ce3913cfd2432a7853f"></a>

## [登记签发复检报告](slices/cap-write-route-confirm-7758a1e7-2ecf-5928-a-e9753cc36a8fa0a7b097f9ed0cba8b7f66a9c5a45ae88ce3913cfd2432a7853f.json)

<a id="cap-write-route-confirm-7758a1e7-2ecf-5928-a-e9753cc36a8fa0a7b097f9ed0cba8b7f66a9c5a45ae88ce3913cfd2432a7853f--interaction-1dfd9167041990df6878d70bd3691db8bc8aa3c9c693ea3adf414fda404f9cef"></a>

### 网关提交独立复检报告，记录原报告摘要及同一件样品编号。

- **角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **业务前置** `disputed-retest-flow#retest`
- **关联任务** [服务端](tasks.md#implementation-task-b49b225fcf56a41ea4994e485ca6d28366a399003c7271ce6b6f6ad1a4f18880) · [前端对接](tasks.md#implementation-task-54d85aa63b9e16bf3373eccf54f98cac03d1634ffde4df194a2f9b9c1ff360f6) · [HTTP 验收](tasks.md#implementation-task-d3776026c25c114688c7e3a4e715f4c69e56017b01f298d834b4534c743aeb0b)
- **输入责任** `report_ref` · `user` · `id` · 必填
- **输入责任** `report_digest` · `user` · `string` · 必填
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `original_report_digest` · `service` · `string` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7758a1e7-2ecf-5928-aa63-3a2914fab686` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.confirmed_at` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.sample_id` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.original_report_digest` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_ref` · `7758a1e7-2ecf-5928-aa63-3a2914fab686.report_digest`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/report_digest` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-7758a1e7-2ecf-5928-a-e9753cc36a8fa0a7b097f9ed0cba8b7f66a9c5a45ae88ce3913cfd2432a7853f--interaction-1dfd9167041990df6878d70bd3691db8bc8aa3c9c693ea3adf414fda404f9cef--a3758513415a04a3ca40ceeeeccf22989c38fb8802bd646c8c1af983444af3a3"></a>

#### `disputed-retest-flow#revised`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationRetest` · `POST /test-commissions/{contractId}/retest/confirmation`
- **场景前置** `disputed-retest-flow#retest`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `report_digest` = `"sha256-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1"` · `report_ref` = `"report-3133-retest"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /retest-confirmations/{retestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-12T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-revised"` · `$["original_report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_digest"]` = `"sha256-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1"` · `$["report_ref"]` = `"report-3133-retest"` · `$["sample_id"]` = `"fixture-unit-2030"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/sample_id` · `HTTP 422` `input.invalid` `/report_digest` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-7758a1e7-2ecf-5928-a-e9753cc36a8fa0a7b097f9ed0cba8b7f66a9c5a45ae88ce3913cfd2432a7853f--interaction-1dfd9167041990df6878d70bd3691db8bc8aa3c9c693ea3adf414fda404f9cef--75ed148515e84f5c723eb758641cecd9de69f552a49f2717fd8e628d25f71c39"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#revised`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationRetest` · `POST /test-commissions/{contractId}/retest/confirmation`
- **场景前置** `disputed-retest-flow#retest`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `report_digest` = `"sha256-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1"` · `report_ref` = `"report-3133-retest"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /retest-confirmations/{retestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-12T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-revised"` · `$["original_report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_digest"]` = `"sha256-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1"` · `$["report_ref"]` = `"report-3133-retest"` · `$["sample_id"]` = `"fixture-unit-2030"`

<a id="cap-write-route-confirm-7758a1e7-2ecf-5928-a-e9753cc36a8fa0a7b097f9ed0cba8b7f66a9c5a45ae88ce3913cfd2432a7853f--interaction-1dfd9167041990df6878d70bd3691db8bc8aa3c9c693ea3adf414fda404f9cef--0c2e68fb6a79dcc39a9a05b791fb6763971ce7089fb804681b48f9364e513f75"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#revised`

- **执行角色** `0442fa81-2ad5-5afa-a9c5-7595d8264b60`
- **入口操作** `confirmConfirmationRetest` · `POST /test-commissions/{contractId}/retest/confirmation`
- **场景前置** `disputed-retest-flow#retest`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `report_digest` = `"sha256-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1"` · `report_ref` = `"report-3133-retest"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /retest-confirmations/{retestConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-12T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-revised"` · `$["original_report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"` · `$["report_digest"]` = `"sha256-5e829347f6cbacf385ec5e6a8c9c1a73210b2d196a85be110f498698771583d1"` · `$["report_ref"]` = `"report-3133-retest"` · `$["sample_id"]` = `"fixture-unit-2030"`

<a id="cap-write-route-confirm-d94d3c23-9021-58bc-a-1d38f3512e34655569a3e44a5d69ec810365599ae663afe9841f42087381fe34"></a>

## [登记报告签收回执](slices/cap-write-route-confirm-d94d3c23-9021-58bc-a-1d38f3512e34655569a3e44a5d69ec810365599ae663afe9841f42087381fe34.json)

<a id="cap-write-route-confirm-d94d3c23-9021-58bc-a-1d38f3512e34655569a3e44a5d69ec810365599ae663afe9841f42087381fe34--interaction-e6d5dd4cb366dcfe59857c71177c2639e80a1df33162728118eab36c40038c46"></a>

### 委托方签收并保留原报告摘要。

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#deliver` · `standard-test-report#received#discover`
- **关联任务** [服务端](tasks.md#implementation-task-b5f10bb593d80815cf8074483260427257a328b0871f9807a44a03c92268effd) · [前端对接](tasks.md#implementation-task-c8096c6779bf1ba8e8e99b92aabded09b8ba468a8db1794aba7a0fa36d752e1d) · [HTTP 验收](tasks.md#implementation-task-b4591a38edabdb0248b69659117cc539d8e26b26408f2e8a2d628065cc2c1173)
- **输入责任** `original_report_digest` · `service` · `string` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d94d3c23-9021-58bc-ace3-6f6a702c80bd` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.id` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.confirmed_at` · `d94d3c23-9021-58bc-ace3-6f6a702c80bd.original_report_digest`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-d94d3c23-9021-58bc-a-1d38f3512e34655569a3e44a5d69ec810365599ae663afe9841f42087381fe34--interaction-e6d5dd4cb366dcfe59857c71177c2639e80a1df33162728118eab36c40038c46--e262bd9d5e8d4dbdfecbcc8fa3e2ac0c0caf139a287263813183840eac51fa92"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#received`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `confirmConfirmationReportDelivery` · `POST /test-commissions/{contractId}/report-delivery/confirmation`
- **入口资格** 从 `standard-test-report#received#discover` 提供的当前关系 `ev:confirm-report-delivery` 进入
- **场景前置** `standard-test-report#deliver` · `standard-test-report#received#discover`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /report-delivery-confirmations/{reportDeliveryConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T11:00:00Z"` · `$["id"]` = `"standard-test-report-received"` · `$["original_report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"`

<a id="cap-write-route-confirm-d94d3c23-9021-58bc-a-1d38f3512e34655569a3e44a5d69ec810365599ae663afe9841f42087381fe34--interaction-e6d5dd4cb366dcfe59857c71177c2639e80a1df33162728118eab36c40038c46--fc4902fb5d6258041887cd6f91c7e28d08461cd91e7d943ffe5ec175866aee3e"></a>

#### `standard-test-report#received`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `confirmConfirmationReportDelivery` · `POST /test-commissions/{contractId}/report-delivery/confirmation`
- **入口资格** 从 `standard-test-report#received#discover` 提供的当前关系 `ev:confirm-report-delivery` 进入
- **场景前置** `standard-test-report#deliver` · `standard-test-report#received#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /report-delivery-confirmations/{reportDeliveryConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-06T11:00:00Z"` · `$["id"]` = `"standard-test-report-received"` · `$["original_report_digest"]` = `"sha256-31741c5f3ff05834349a6ac166101a595c4405502c26c98e2a3c5de869f7bc1a"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/original_report_digest` · `HTTP 409` `state.conflict`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d"></a>

## [发起检测资质征询](slices/cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d.json)

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-0324d5dc622f730848a40fb0cbaa3f176fcac508a086e1620d505994b8b992bf"></a>

### 委托单位归档有效资质并提交电气安全检测项目和样品编号。

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **关联任务** [服务端](tasks.md#implementation-task-6e7daea02643f3d9a7567c3a0e66e4ca66c4ca03168c48d502cae52eb55fcd4d) · [前端对接](tasks.md#implementation-task-c3b47565693c08b6be95f6bfd1c323f8012b5d86fbe1a73792065470ee0a6e24) · [HTTP 验收](tasks.md#implementation-task-77ddbfa10273b52d5e05a5bf68b4dd2147b8fb1cee407b1a85d195d3ec911d18)
- **输入责任** `sample_id` · `user` · `id` · 必填
- **输入责任** `method` · `user` · `string` · 必填
- **输入责任** `qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-0324d5dc622f730848a40fb0cbaa3f176fcac508a086e1620d505994b8b992bf--d3a1071b14d4df0aaf7366293c462a768aa50671f4928decd37c4ca4608a5c5f"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"standard-test-report-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-0324d5dc622f730848a40fb0cbaa3f176fcac508a086e1620d505994b8b992bf--ec3c4fea3b86708edc59b6266b68b5b80c3a8cdaa52835da83d5c80ead3fe8ea"></a>

#### `standard-test-report` / `standard-test-report-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"standard-test-report-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-4bd1293dd8ab67b2d5cc3500b2a67a3eddfc5bd2c4bed1325a89ba766aee1075"></a>

### 委托单位归档有效资质并提交电气安全检测项目和样品编号。

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **关联任务** [服务端](tasks.md#implementation-task-6e7daea02643f3d9a7567c3a0e66e4ca66c4ca03168c48d502cae52eb55fcd4d) · [前端对接](tasks.md#implementation-task-c3b47565693c08b6be95f6bfd1c323f8012b5d86fbe1a73792065470ee0a6e24) · [HTTP 验收](tasks.md#implementation-task-77ddbfa10273b52d5e05a5bf68b4dd2147b8fb1cee407b1a85d195d3ec911d18)
- **输入责任** `sample_id` · `user` · `id` · 必填
- **输入责任** `method` · `user` · `string` · 必填
- **输入责任** `qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-4bd1293dd8ab67b2d5cc3500b2a67a3eddfc5bd2c4bed1325a89ba766aee1075--e35ebe1ef924622622488bb808144be5220b51d660b201b736eedff54d87dd89"></a>

#### `standard-test-report-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"standard-test-report-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d5a9e2a8c9f56e2c5e6e25c0e80a9375d5189115679b10471acd15e26a019031"></a>

### 委托单位归档有效资质并提交电气安全检测项目和样品编号。

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **关联任务** [服务端](tasks.md#implementation-task-6e7daea02643f3d9a7567c3a0e66e4ca66c4ca03168c48d502cae52eb55fcd4d) · [前端对接](tasks.md#implementation-task-c3b47565693c08b6be95f6bfd1c323f8012b5d86fbe1a73792065470ee0a6e24) · [HTTP 验收](tasks.md#implementation-task-77ddbfa10273b52d5e05a5bf68b4dd2147b8fb1cee407b1a85d195d3ec911d18)
- **输入责任** `sample_id` · `user` · `id` · 必填
- **输入责任** `method` · `user` · `string` · 必填
- **输入责任** `qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/method` · 停止当前操作

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d5a9e2a8c9f56e2c5e6e25c0e80a9375d5189115679b10471acd15e26a019031--d9cc4029ab8727a8011a6318019648b0840633fae287322847a3c8276f7bbb37"></a>

#### `disputed-retest-flow-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/method`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d5a9e2a8c9f56e2c5e6e25c0e80a9375d5189115679b10471acd15e26a019031--52b3bd4639c3e61b4d865bb97ed54ef218ad629e9f491357041af336287f98b6"></a>

#### `read.context-testing-qualification-cdce9c428800` / `disputed-retest-flow-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d6c9870f9b77ae4749111f40bbd1ad980554cbcf21ad7047767971a822576615"></a>

### 委托单位归档有效资质并提交电气安全检测项目和样品编号。

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **关联任务** [服务端](tasks.md#implementation-task-6e7daea02643f3d9a7567c3a0e66e4ca66c4ca03168c48d502cae52eb55fcd4d) · [前端对接](tasks.md#implementation-task-c3b47565693c08b6be95f6bfd1c323f8012b5d86fbe1a73792065470ee0a6e24) · [HTTP 验收](tasks.md#implementation-task-77ddbfa10273b52d5e05a5bf68b4dd2147b8fb1cee407b1a85d195d3ec911d18)
- **输入责任** `sample_id` · `user` · `id` · 必填
- **输入责任** `method` · `user` · `string` · 必填
- **输入责任** `qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ce85d33e-f6f0-5987-a4f0-82992b782da9` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.started_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.expired_at` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.sample_id` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.method` · `ce85d33e-f6f0-5987-a4f0-82992b782da9.qualification_ref`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d6c9870f9b77ae4749111f40bbd1ad980554cbcf21ad7047767971a822576615--7ca8fd832f206396ec2e966c98f130acd08ed3863439ba93dd5ff61854b30865"></a>

#### `disputed-retest-flow` / `disputed-retest-flow-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d6c9870f9b77ae4749111f40bbd1ad980554cbcf21ad7047767971a822576615--bb93f59361ae6973cb3f655dec8b0dc32f662587094697aa84d56a3824c0a035"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-open-ce85d33e-f6f0-5987-a4f0-2c97c0c4d12ed145715d1fbaaec22edbccdd4f597f671a7b7bad8cac10f3307d--interaction-d6c9870f9b77ae4749111f40bbd1ad980554cbcf21ad7047767971a822576615--3d366d9f7f84a74609c824064dcd0eb3d2214941fd689a69a67302700e14e31c"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow-testing-qualification#qualify`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `openRfpTestingInquiry` · `POST /testing-inquiries`
- **请求示例** `method` = `"electrical-safety"` · `qualification_ref` = `"qualification-2030"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-testing-offer`
- **详情读取** `GET /testing-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-qualify"` · `$["method"]` = `"electrical-safety"` · `$["qualification_ref"]` = `"qualification-2030"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001"></a>

## [提交资质及检测项确认，回应检测资质征询](slices/cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001.json)

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-16353cd1d514c8f34069cea72b3d672f879e6744d7e17930575352734aa71122"></a>

### 实验室审核资质并确认待检测项目，允许转入签约。

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **关联任务** [服务端](tasks.md#implementation-task-33b87d9cfa2f9a14dd51928211184f4a675e5f716299bb73b882c9b872b078cf) · [前端对接](tasks.md#implementation-task-e4a18dc950786d23b579d1d02476482479811cacc3eab5d83d2c545cb9b71c17) · [HTTP 验收](tasks.md#implementation-task-378f53797c377d2614c12ba21f66573e1cb1375cef976e7133d168a60b1ba745)
- **输入责任** `approved` · `user` · `bool` · 必填
- **输入责任** `verified_qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-16353cd1d514c8f34069cea72b3d672f879e6744d7e17930575352734aa71122--10078d3ec0a6ee86628f66bd07da6f79c2be94e9b98b9dc99866a1d75b332776"></a>

#### `disputed-retest-flow` / `disputed-retest-flow-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `disputed-retest-flow-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-16353cd1d514c8f34069cea72b3d672f879e6744d7e17930575352734aa71122--8778558555a97bfe0628fe97e5e85aaba8a07519e7221ca9e3c17f6f81cc3dae"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `disputed-retest-flow-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow_capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-16353cd1d514c8f34069cea72b3d672f879e6744d7e17930575352734aa71122--ed309a1a7f50a5cdae6106c4a865b4ee5c623da70cb849e6b519affac39e5c73"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `disputed-retest-flow-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow_capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-487a4283b62ce1636a1647ea4cdc42c12b440a1f74b1068b523b6b65c72577ca"></a>

### 实验室审核资质并确认待检测项目，允许转入签约。

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **关联任务** [服务端](tasks.md#implementation-task-33b87d9cfa2f9a14dd51928211184f4a675e5f716299bb73b882c9b872b078cf) · [前端对接](tasks.md#implementation-task-e4a18dc950786d23b579d1d02476482479811cacc3eab5d83d2c545cb9b71c17) · [HTTP 验收](tasks.md#implementation-task-378f53797c377d2614c12ba21f66573e1cb1375cef976e7133d168a60b1ba745)
- **输入责任** `approved` · `user` · `bool` · 必填
- **输入责任** `verified_qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/approved` · 停止当前操作

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-487a4283b62ce1636a1647ea4cdc42c12b440a1f74b1068b523b6b65c72577ca--c00bd3e8055c8a73553e7ad10ef3688f73ec666643ed68fa15ce5f878fc2c751"></a>

#### `disputed-retest-flow-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `disputed-retest-flow-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/approved`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-487a4283b62ce1636a1647ea4cdc42c12b440a1f74b1068b523b6b65c72577ca--76f92f6b812d10398c02f3a8876c98af0f75c91070d14efa6fd6d41b2f364397"></a>

#### `read.context-testing-qualification-cdce9c428800` / `disputed-retest-flow-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `disputed-retest-flow-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#qualify` · `disputed-retest-flow-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow-testing-qualification_capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"disputed-retest-flow-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-53310782dfcb1e8b7f436a5bdad4a15a8ef3bac589f805115db87f2a1eed8f73"></a>

### 实验室审核资质并确认待检测项目，允许转入签约。

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `standard-test-report-testing-qualification#qualify` · `standard-test-report-testing-qualification#offer#discover`
- **关联任务** [服务端](tasks.md#implementation-task-33b87d9cfa2f9a14dd51928211184f4a675e5f716299bb73b882c9b872b078cf) · [前端对接](tasks.md#implementation-task-e4a18dc950786d23b579d1d02476482479811cacc3eab5d83d2c545cb9b71c17) · [HTTP 验收](tasks.md#implementation-task-378f53797c377d2614c12ba21f66573e1cb1375cef976e7133d168a60b1ba745)
- **输入责任** `approved` · `user` · `bool` · 必填
- **输入责任** `verified_qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`
- **失败与恢复** rule.qualification-required · 停止当前操作

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-53310782dfcb1e8b7f436a5bdad4a15a8ef3bac589f805115db87f2a1eed8f73--ef1f6f6b7f99f4244e4f8695f644ebbeb0a73ccdfc3117fee4821dd9341dbd44"></a>

#### `standard-test-report-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `standard-test-report-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `standard-test-report-testing-qualification#qualify` · `standard-test-report-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"standard-test-report-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`
- **拒绝条件** `HTTP 409` `guard.rejected`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-ecc07b5417aeb31e00ebe886ce635c591c5f2a7ea5b029640d38c3d1852a6f37"></a>

### 实验室审核资质并确认待检测项目，允许转入签约。

- **角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **业务前置** `standard-test-report-testing-qualification#qualify` · `standard-test-report-testing-qualification#offer#discover`
- **关联任务** [服务端](tasks.md#implementation-task-33b87d9cfa2f9a14dd51928211184f4a675e5f716299bb73b882c9b872b078cf) · [前端对接](tasks.md#implementation-task-e4a18dc950786d23b579d1d02476482479811cacc3eab5d83d2c545cb9b71c17) · [HTTP 验收](tasks.md#implementation-task-378f53797c377d2614c12ba21f66573e1cb1375cef976e7133d168a60b1ba745)
- **输入责任** `approved` · `user` · `bool` · 必填
- **输入责任** `verified_qualification_ref` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `16b25794-b3ee-5899-ae02-08cf03290850` · `16b25794-b3ee-5899-ae02-08cf03290850.id` · `16b25794-b3ee-5899-ae02-08cf03290850.started_at` · `16b25794-b3ee-5899-ae02-08cf03290850.expired_at` · `16b25794-b3ee-5899-ae02-08cf03290850.approved` · `16b25794-b3ee-5899-ae02-08cf03290850.verified_qualification_ref`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-ecc07b5417aeb31e00ebe886ce635c591c5f2a7ea5b029640d38c3d1852a6f37--52fa3acd148f0c471e7bcb158c227d07675e95286b80a440c6971f94813fab38"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `standard-test-report-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `standard-test-report-testing-qualification#qualify` · `standard-test-report-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `standard-test-report_capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"standard-test-report-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`

<a id="cap-write-route-propose-16b25794-b3ee-5899-a-65a0fd3968260b81ad1f26e83ad5e750efa261ddfc698d3225c918f6dc715001--interaction-ecc07b5417aeb31e00ebe886ce635c591c5f2a7ea5b029640d38c3d1852a6f37--1ffb29926d8357e8fca009fdfcd908e316451113fb8f9095afde7094c36f1d77"></a>

#### `standard-test-report` / `standard-test-report-testing-qualification#offer`

- **执行角色** `abbe52c7-6776-58de-aaf5-4d065c97ac92`
- **入口操作** `proposeProposalTestingOffer` · `POST /testing-inquiries/{inquiryId}/testing-offer`
- **入口资格** 从 `standard-test-report-testing-qualification#offer#discover` 提供的当前关系 `ev:propose-testing-offer` 进入
- **场景前置** `standard-test-report-testing-qualification#qualify` · `standard-test-report-testing-qualification#offer#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **请求示例** `approved` = `true` · `verified_qualification_ref` = `"qualification-2030"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-test-commission`
- **详情读取** `GET /testing-offers/{testingOfferId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"standard-test-report-offer"` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `$["verified_qualification_ref"]` = `"qualification-2030"`

<a id="cap-write-route-request-6a5c8a15-f655-55c5-a-9cbec761c70df1cd353b7e9c755219196de70dcdce83bb9cc8905295ca493b9c"></a>

## [发起异议复检申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-6a5c8a15-f655-55c5-a-9cbec761c70df1cd353b7e9c755219196de70dcdce83bb9cc8905295ca493b9c.json)

<a id="cap-write-route-request-6a5c8a15-f655-55c5-a-9cbec761c70df1cd353b7e9c755219196de70dcdce83bb9cc8905295ca493b9c--interaction-5171ed26ca72c9ef50f125a1d05d06fe8f1ed7caaf4379d6e4bdc4e185356441"></a>

### 委托方在七天内提出读数异议并引用原封签样品。

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#report` · `disputed-retest-flow#retest#discover`
- **关联任务** [服务端](tasks.md#implementation-task-8040a166203cbadcfab61fbd90425e48496e8c259058c232b2c5039fe1db8c8d) · [前端对接](tasks.md#implementation-task-2ae0794976a28cea77ca83dba17ac41fde6be501411f2546a8d44d78af9b9f7a) · [HTTP 验收](tasks.md#implementation-task-7025a64b0963877a35ed48c88a720f79b1f0d5b75f0061094728a8939864e224)
- **输入责任** `sample_id` · `user` · `id` · 必填
- **输入责任** `reason` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **待处理** `6a5c8a15-f655-55c5-a295-2add0a454156`，等待 `6a5c8a15-f655-55c5-a295-2add0a454156.requestState`
- **失败与恢复** rule.retest-with-original-sample · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/reason` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-6a5c8a15-f655-55c5-a-9cbec761c70df1cd353b7e9c755219196de70dcdce83bb9cc8905295ca493b9c--interaction-5171ed26ca72c9ef50f125a1d05d06fe8f1ed7caaf4379d6e4bdc4e185356441--8dd18fe7aa016aa47307c3751a13aab2b57f008128e356b5f03670d17d4c538c"></a>

#### `disputed-retest-flow#retest`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestRetest` · `POST /test-commissions/{contractId}/retest`
- **入口资格** 从 `disputed-retest-flow#retest#discover` 提供的当前关系 `ev:request-retest` 进入
- **场景前置** `disputed-retest-flow#report` · `disputed-retest-flow#retest#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `reason` = `"申请复核异常读数"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-retest`
- **详情读取** `GET /retest-requests/{retestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.retest` · `disputed-retest-flow#revised` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-15T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-retest"` · `$["reason"]` = `"申请复核异常读数"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-08T09:00:00Z"`
- **拒绝条件** `HTTP 409` `guard.rejected` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/reason` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-6a5c8a15-f655-55c5-a-9cbec761c70df1cd353b7e9c755219196de70dcdce83bb9cc8905295ca493b9c--interaction-5171ed26ca72c9ef50f125a1d05d06fe8f1ed7caaf4379d6e4bdc4e185356441--c56be28efca364ca2e0c727e1d324dec50f4e2e946860b12dc5cccd1f397613b"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#retest`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestRetest` · `POST /test-commissions/{contractId}/retest`
- **入口资格** 从 `disputed-retest-flow#retest#discover` 提供的当前关系 `ev:request-retest` 进入
- **场景前置** `disputed-retest-flow#report` · `disputed-retest-flow#retest#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `reason` = `"申请复核异常读数"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-retest`
- **详情读取** `GET /retest-requests/{retestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.retest` · `disputed-retest-flow#revised` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-15T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-retest"` · `$["reason"]` = `"申请复核异常读数"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-08T09:00:00Z"`

<a id="cap-write-route-request-6a5c8a15-f655-55c5-a-9cbec761c70df1cd353b7e9c755219196de70dcdce83bb9cc8905295ca493b9c--interaction-5171ed26ca72c9ef50f125a1d05d06fe8f1ed7caaf4379d6e4bdc4e185356441--8f04d10dc7d11e2fcbfee8b57e9e33e5d64ce59a50366d7a0fb68fc11a7827d2"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#retest`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestRetest` · `POST /test-commissions/{contractId}/retest`
- **入口资格** 从 `disputed-retest-flow#retest#discover` 提供的当前关系 `ev:request-retest` 进入
- **场景前置** `disputed-retest-flow#report` · `disputed-retest-flow#retest#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **请求示例** `reason` = `"申请复核异常读数"` · `sample_id` = `"fixture-unit-2030"`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-retest`
- **详情读取** `GET /retest-requests/{retestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.retest-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.retest` · `disputed-retest-flow#revised` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-15T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-retest"` · `$["reason"]` = `"申请复核异常读数"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["started_at"]` = `"2026-09-08T09:00:00Z"`

<a id="cap-write-route-request-ac006dca-d119-5d50-a-d9b6c9d53900313dedc672e761e4657b4340cd8329467258f10e5e5686f3d2fa"></a>

## [发起报告签收申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-ac006dca-d119-5d50-a-d9b6c9d53900313dedc672e761e4657b4340cd8329467258f10e5e5686f3d2fa.json)

<a id="cap-write-route-request-ac006dca-d119-5d50-a-d9b6c9d53900313dedc672e761e4657b4340cd8329467258f10e5e5686f3d2fa--interaction-33e20cc764edaf3486ae1db1e425045021ed01c39d826a79230a47e286854231"></a>

### 实验室申请委托方签收正式报告。

- **角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **业务前置** `standard-test-report#report` · `standard-test-report#deliver#discover`
- **关联任务** [服务端](tasks.md#implementation-task-7aceb32be63ded6a1a9c89ed0d16edb74876c3243528162f384cda0d13017db0) · [前端对接](tasks.md#implementation-task-ff48c83e6a53a89e57a5009f812ab8f91a751f51d8e593d53943f1082361a6e1) · [HTTP 验收](tasks.md#implementation-task-b4d0806f4be6937b1a36e414c79d9f8c8fed13c6d4ef365e4e617610d50d5646)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ac006dca-d119-5d50-a69a-bb49b604d085` · `ac006dca-d119-5d50-a69a-bb49b604d085.id` · `ac006dca-d119-5d50-a69a-bb49b604d085.started_at` · `ac006dca-d119-5d50-a69a-bb49b604d085.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-ac006dca-d119-5d50-a-d9b6c9d53900313dedc672e761e4657b4340cd8329467258f10e5e5686f3d2fa--interaction-33e20cc764edaf3486ae1db1e425045021ed01c39d826a79230a47e286854231--aa798bb1a2b3e6da2685c7f2fb4bddf91d2fb3b5f8cacba9d4dfc849bec56ebe"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#deliver`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `requestRequestReportDelivery` · `POST /test-commissions/{contractId}/report-delivery`
- **入口资格** 从 `standard-test-report#deliver#discover` 提供的当前关系 `ev:request-report-delivery` 进入
- **场景前置** `standard-test-report#report` · `standard-test-report#deliver#discover`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-report-delivery`
- **详情读取** `GET /report-delivery-requests/{reportDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-07T10:00:00Z"` · `$["id"]` = `"standard-test-report-deliver"` · `$["started_at"]` = `"2026-09-06T10:00:00Z"`

<a id="cap-write-route-request-ac006dca-d119-5d50-a-d9b6c9d53900313dedc672e761e4657b4340cd8329467258f10e5e5686f3d2fa--interaction-33e20cc764edaf3486ae1db1e425045021ed01c39d826a79230a47e286854231--44c6555eecd1e6d63f60039a2d0d41f1656c4aebd67d59c8eb2bcc0398cce0de"></a>

#### `standard-test-report#deliver`

- **执行角色** `dc6b4031-77aa-521b-a5d6-6f9d9ae24848`
- **入口操作** `requestRequestReportDelivery` · `POST /test-commissions/{contractId}/report-delivery`
- **入口资格** 从 `standard-test-report#deliver#discover` 提供的当前关系 `ev:request-report-delivery` 进入
- **场景前置** `standard-test-report#report` · `standard-test-report#deliver#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-report-delivery`
- **详情读取** `GET /report-delivery-requests/{reportDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-07T10:00:00Z"` · `$["id"]` = `"standard-test-report-deliver"` · `$["started_at"]` = `"2026-09-06T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e"></a>

## [发起采样交接申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e.json)

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-2afb7879ee4f86131500781d4c85dcabf1441241e1b5969282dfa877bc89c62a"></a>

### 委托方提交待检电气设备，申请采样交接。

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#agreement` · `disputed-retest-flow#handoff#discover`
- **关联任务** [服务端](tasks.md#implementation-task-81180867681d76e2da8034a708635b7e81c2c80a0eedb135734008f6453b7f90) · [前端对接](tasks.md#implementation-task-43ad7e16e52b46d42d1beb55f89debd883b05cb820c649aa2ed30c24a6a07144) · [HTTP 验收](tasks.md#implementation-task-18d10787c98461dfcecce7f21f51831c938eeef7e5df4422e92be666e6edb27a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d8b8a3d0-7890-5661-a81c-ffba7a61582a` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.id` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.started_at` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-2afb7879ee4f86131500781d4c85dcabf1441241e1b5969282dfa877bc89c62a--70cf5265f2902d5a138a21f54ec284e9a3bf94687d084cce1e9c9c49b932e02e"></a>

#### `disputed-retest-flow#handoff`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff`
- **入口资格** 从 `disputed-retest-flow#handoff#discover` 提供的当前关系 `ev:request-sample-handoff` 进入
- **场景前置** `disputed-retest-flow#agreement` · `disputed-retest-flow#handoff#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-sample-handoff`
- **详情读取** `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-03T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-handoff"` · `$["started_at"]` = `"2026-09-02T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-2afb7879ee4f86131500781d4c85dcabf1441241e1b5969282dfa877bc89c62a--0e930489d21257a4cb6c874adccd9f85c5b80aa9283171493a55b1b795303f97"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#handoff`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff`
- **入口资格** 从 `disputed-retest-flow#handoff#discover` 提供的当前关系 `ev:request-sample-handoff` 进入
- **场景前置** `disputed-retest-flow#agreement` · `disputed-retest-flow#handoff#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-sample-handoff`
- **详情读取** `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-03T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-handoff"` · `$["started_at"]` = `"2026-09-02T09:00:00Z"`

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-2afb7879ee4f86131500781d4c85dcabf1441241e1b5969282dfa877bc89c62a--792a8890d5b8debba8f640891a9ad617831ae6f814cad90bb5bacf9a5a6f774f"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#handoff`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff`
- **入口资格** 从 `disputed-retest-flow#handoff#discover` 提供的当前关系 `ev:request-sample-handoff` 进入
- **场景前置** `disputed-retest-flow#agreement` · `disputed-retest-flow#handoff#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-sample-handoff`
- **详情读取** `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-03T09:00:00Z"` · `$["id"]` = `"disputed-retest-flow-handoff"` · `$["started_at"]` = `"2026-09-02T09:00:00Z"`

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-b574b7a0ce741afef4eef36fc037bd217d1b657ca979ab4d3c524989b71548b3"></a>

### 委托方提交待检电气设备，申请采样交接。

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#agreement` · `standard-test-report#handoff#discover`
- **关联任务** [服务端](tasks.md#implementation-task-81180867681d76e2da8034a708635b7e81c2c80a0eedb135734008f6453b7f90) · [前端对接](tasks.md#implementation-task-43ad7e16e52b46d42d1beb55f89debd883b05cb820c649aa2ed30c24a6a07144) · [HTTP 验收](tasks.md#implementation-task-18d10787c98461dfcecce7f21f51831c938eeef7e5df4422e92be666e6edb27a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d8b8a3d0-7890-5661-a81c-ffba7a61582a` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.id` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.started_at` · `d8b8a3d0-7890-5661-a81c-ffba7a61582a.expired_at`

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-b574b7a0ce741afef4eef36fc037bd217d1b657ca979ab4d3c524989b71548b3--8371f1bad7a02f609d8b0b4b1ca0d341163eac71d59e23ce09e7302727efedc7"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#handoff`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff`
- **入口资格** 从 `standard-test-report#handoff#discover` 提供的当前关系 `ev:request-sample-handoff` 进入
- **场景前置** `standard-test-report#agreement` · `standard-test-report#handoff#discover`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-sample-handoff`
- **详情读取** `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-03T09:00:00Z"` · `$["id"]` = `"standard-test-report-handoff"` · `$["started_at"]` = `"2026-09-02T09:00:00Z"`

<a id="cap-write-route-request-d8b8a3d0-7890-5661-a-eff4be7d619420d1c157845b7edbef2586a5a90dc12c70992983adb122fd469e--interaction-b574b7a0ce741afef4eef36fc037bd217d1b657ca979ab4d3c524989b71548b3--e208e30d3ac21f0e61c725bfa7ddf738bd8a3ed56fcae0b3fe8c908cd569c70f"></a>

#### `standard-test-report#handoff`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestSampleHandoff` · `POST /test-commissions/{contractId}/sample-handoff`
- **入口资格** 从 `standard-test-report#handoff#discover` 提供的当前关系 `ev:request-sample-handoff` 进入
- **场景前置** `standard-test-report#agreement` · `standard-test-report#handoff#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-sample-handoff`
- **详情读取** `GET /sample-handoff-requests/{sampleHandoffRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.handoff-complete`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-03T09:00:00Z"` · `$["id"]` = `"standard-test-report-handoff"` · `$["started_at"]` = `"2026-09-02T09:00:00Z"`

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744"></a>

## [发起合规检测申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744.json)

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-bda0126c8934efbe594f3b9e2b0e949e2acc16c99409df1825cd0367280d14c3"></a>

### 检测申请受理后返回 202，样品进入七天检测窗口。

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `disputed-retest-flow#custody` · `disputed-retest-flow#run#discover`
- **关联任务** [服务端](tasks.md#implementation-task-e87de4781c0f0cf938196fabe6915eb8aa6eaf761e7495e06c249c42f437dab8) · [前端对接](tasks.md#implementation-task-db70ab3e7a227c8df3d56eaaa68bd01c5659b14da11035a0ec29676c4a0ff6b1) · [HTTP 验收](tasks.md#implementation-task-1e5c8783f5c6b9ed409cc7a77e7f0438e51c3c828d2fddb1522b1bda3311ba83)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **待处理** `fe543269-5066-5b8b-a39e-4dffe02de955`，等待 `fe543269-5066-5b8b-a39e-4dffe02de955.requestState`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-bda0126c8934efbe594f3b9e2b0e949e2acc16c99409df1825cd0367280d14c3--b31179663a14651b0ede436d3a5dcef24de054df11df35ee90016a8a5bf8f36f"></a>

#### `disputed-retest-flow#run`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestLabTest` · `POST /test-commissions/{contractId}/lab-test`
- **入口资格** 从 `disputed-retest-flow#run#discover` 提供的当前关系 `ev:request-lab-test` 进入
- **场景前置** `disputed-retest-flow#custody` · `disputed-retest-flow#run#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-lab-test`
- **详情读取** `GET /lab-test-requests/{labTestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.lab-test` · `disputed-retest-flow#report` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-09T11:00:00Z"` · `$["id"]` = `"disputed-retest-flow-run"` · `$["started_at"]` = `"2026-09-02T11:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-bda0126c8934efbe594f3b9e2b0e949e2acc16c99409df1825cd0367280d14c3--5439399ae1023952d66150c2a8e2b6a611e80ba65846a43aa9a80027ae3a34a5"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#run`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestLabTest` · `POST /test-commissions/{contractId}/lab-test`
- **入口资格** 从 `disputed-retest-flow#run#discover` 提供的当前关系 `ev:request-lab-test` 进入
- **场景前置** `disputed-retest-flow#custody` · `disputed-retest-flow#run#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-lab-test`
- **详情读取** `GET /lab-test-requests/{labTestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.lab-test` · `disputed-retest-flow#report` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-09T11:00:00Z"` · `$["id"]` = `"disputed-retest-flow-run"` · `$["started_at"]` = `"2026-09-02T11:00:00Z"`

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-bda0126c8934efbe594f3b9e2b0e949e2acc16c99409df1825cd0367280d14c3--08ff42c3ca00542949e38f9982978ab4d9e97ba10dd74edcd841f404481b136b"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#run`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestLabTest` · `POST /test-commissions/{contractId}/lab-test`
- **入口资格** 从 `disputed-retest-flow#run#discover` 提供的当前关系 `ev:request-lab-test` 进入
- **场景前置** `disputed-retest-flow#custody` · `disputed-retest-flow#run#discover`
- **资源绑定** `contractId` 来自 `disputed-retest-flow_capture_5_0`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-lab-test`
- **详情读取** `GET /lab-test-requests/{labTestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.lab-test` · `disputed-retest-flow#report` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-09T11:00:00Z"` · `$["id"]` = `"disputed-retest-flow-run"` · `$["started_at"]` = `"2026-09-02T11:00:00Z"`

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-f7a62989ef59438a18a0eaef26be872cd57a8f082afee9efe04ad29df54bc38f"></a>

### 检测申请受理后返回 202，样品进入七天检测窗口。

- **角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **业务前置** `standard-test-report#custody` · `standard-test-report#run#discover`
- **关联任务** [服务端](tasks.md#implementation-task-e87de4781c0f0cf938196fabe6915eb8aa6eaf761e7495e06c249c42f437dab8) · [前端对接](tasks.md#implementation-task-db70ab3e7a227c8df3d56eaaa68bd01c5659b14da11035a0ec29676c4a0ff6b1) · [HTTP 验收](tasks.md#implementation-task-1e5c8783f5c6b9ed409cc7a77e7f0438e51c3c828d2fddb1522b1bda3311ba83)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **待处理** `fe543269-5066-5b8b-a39e-4dffe02de955`，等待 `fe543269-5066-5b8b-a39e-4dffe02de955.requestState`
- **失败与恢复** rule.custody-before-test · 停止当前操作

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-f7a62989ef59438a18a0eaef26be872cd57a8f082afee9efe04ad29df54bc38f--4ba14fbf95557c7a4d31c2de1efcf723823700a9847f1e2dabbc92ca9a3786c5"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#run`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestLabTest` · `POST /test-commissions/{contractId}/lab-test`
- **入口资格** 从 `standard-test-report#run#discover` 提供的当前关系 `ev:request-lab-test` 进入
- **场景前置** `standard-test-report#custody` · `standard-test-report#run#discover`
- **资源绑定** `contractId` 来自 `standard-test-report_capture_5_0`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-lab-test`
- **详情读取** `GET /lab-test-requests/{labTestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.lab-test` · `standard-test-report#report` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-09T11:00:00Z"` · `$["id"]` = `"standard-test-report-run"` · `$["started_at"]` = `"2026-09-02T11:00:00Z"`

<a id="cap-write-route-request-fe543269-5066-5b8b-a-526824e2eb82321f6127636fa4da7c626a104c11aeb6d3f88b13d8ebd170d744--interaction-f7a62989ef59438a18a0eaef26be872cd57a8f082afee9efe04ad29df54bc38f--7c8062bae81867c518d174510cdddcc66ca61a621b580d829969d9a18d81a7b8"></a>

#### `standard-test-report#run`

- **执行角色** `b1995222-aa53-5624-a792-7c50f0e1c871`
- **入口操作** `requestRequestLabTest` · `POST /test-commissions/{contractId}/lab-test`
- **入口资格** 从 `standard-test-report#run#discover` 提供的当前关系 `ev:request-lab-test` 进入
- **场景前置** `standard-test-report#custody` · `standard-test-report#run#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `202`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `status`
- **响应中不可用的关系** `ev:confirm-lab-test`
- **详情读取** `GET /lab-test-requests/{labTestRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.report-issued`
- **异步等待** 最多读取 20 次 · `self` · `curies` · `ev:contract` · 间隔 250 毫秒
- **结果读取** `confirmation.lab-test` · `standard-test-report#report` · `b1995222-aa53-5624-a792-7c50f0e1c871`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-09T11:00:00Z"` · `$["id"]` = `"standard-test-report-run"` · `$["started_at"]` = `"2026-09-02T11:00:00Z"`
- **拒绝条件** `HTTP 409` `guard.rejected`

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8"></a>

## [接受资质及检测项确认并签署合规检测委托协议](slices/cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8.json)

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-43ea4c9f99b5b24de760650f575a3dc0210cf135dd7fa1f5cec88ca69093ca6c"></a>

### 双方签署检测委托，项目及样品编号不允许客户端改写。

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `standard-test-report-testing-qualification#offer` · `standard-test-report#agreement#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0ac35bde841c520381b804a8992fb69947d9041bafe24ef25cb24be893b24063) · [前端对接](tasks.md#implementation-task-857d0fbc4999e05a6f21e87b7e63f4bc718993f4c2814b0368038e9c82b84155) · [HTTP 验收](tasks.md#implementation-task-e2006ff3605f864dc927bbd2303a51c83484bf55b07b5b9811430704d4c56914)
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `method` · `service` · `string` · 禁填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fa194860-eeb4-501e-a089-e48a591bc8e3` · `fa194860-eeb4-501e-a089-e48a591bc8e3.id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.signed_at` · `fa194860-eeb4-501e-a089-e48a591bc8e3.sample_id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.method`

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-43ea4c9f99b5b24de760650f575a3dc0210cf135dd7fa1f5cec88ca69093ca6c--f22671d00ee4b2794ffe2576ea3043b1b340377340a3850d3e1a0122aa7cad99"></a>

#### `read.context-test-commission-ad5ea09d5305` / `standard-test-report#agreement`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `sign-from-proposal.testing-offerContractTestCommission` · `POST /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **入口资格** 从 `standard-test-report#agreement#discover` 提供的当前关系 `ev:sign-test-commission` 进入
- **场景前置** `standard-test-report-testing-qualification#offer` · `standard-test-report#agreement#discover`
- **资源绑定** `inquiryId` 来自 `standard-test-report_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal`
- **响应中不可用的关系** `ev:request-lab-test` · `ev:request-report-delivery` · `ev:request-retest` · `ev:request-sample-handoff`
- **详情读取** `GET /test-commissions/{contractId}`
- **可读取的响应事实** `$["id"]` = `"standard-test-report-agreement"` · `$["method"]` = `"electrical-safety"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["signed_at"]` = `"2026-09-01T11:00:00Z"`

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-43ea4c9f99b5b24de760650f575a3dc0210cf135dd7fa1f5cec88ca69093ca6c--a5d2564911b6228c1ff1c03fe67b38a3795f069244672803cfeec7d70a5f9a05"></a>

#### `standard-test-report#agreement`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `sign-from-proposal.testing-offerContractTestCommission` · `POST /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **入口资格** 从 `standard-test-report#agreement#discover` 提供的当前关系 `ev:sign-test-commission` 进入
- **场景前置** `standard-test-report-testing-qualification#offer` · `standard-test-report#agreement#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal`
- **响应中不可用的关系** `ev:request-lab-test` · `ev:request-report-delivery` · `ev:request-retest` · `ev:request-sample-handoff`
- **详情读取** `GET /test-commissions/{contractId}`
- **可读取的响应事实** `$["id"]` = `"standard-test-report-agreement"` · `$["method"]` = `"electrical-safety"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["signed_at"]` = `"2026-09-01T11:00:00Z"`

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-c41d0575e19a39cc0cb7f822d098ed7145db857c68d2545f958709aa58d2ff13"></a>

### 双方签署检测委托，项目及样品编号不允许客户端改写。

- **角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **业务前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow#agreement#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0ac35bde841c520381b804a8992fb69947d9041bafe24ef25cb24be893b24063) · [前端对接](tasks.md#implementation-task-857d0fbc4999e05a6f21e87b7e63f4bc718993f4c2814b0368038e9c82b84155) · [HTTP 验收](tasks.md#implementation-task-e2006ff3605f864dc927bbd2303a51c83484bf55b07b5b9811430704d4c56914)
- **输入责任** `sample_id` · `service` · `id` · 禁填 · derived
- **输入责任** `method` · `service` · `string` · 禁填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fa194860-eeb4-501e-a089-e48a591bc8e3` · `fa194860-eeb4-501e-a089-e48a591bc8e3.id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.signed_at` · `fa194860-eeb4-501e-a089-e48a591bc8e3.sample_id` · `fa194860-eeb4-501e-a089-e48a591bc8e3.method`
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-c41d0575e19a39cc0cb7f822d098ed7145db857c68d2545f958709aa58d2ff13--17289a05c0f1b334fc2c60fa186922432ada858847c8fe40f59a21800895a5b2"></a>

#### `disputed-retest-flow#agreement`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `sign-from-proposal.testing-offerContractTestCommission` · `POST /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **入口资格** 从 `disputed-retest-flow#agreement#discover` 提供的当前关系 `ev:sign-test-commission` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow#agreement#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal`
- **响应中不可用的关系** `ev:request-lab-test` · `ev:request-report-delivery` · `ev:request-retest` · `ev:request-sample-handoff`
- **详情读取** `GET /test-commissions/{contractId}`
- **可读取的响应事实** `$["id"]` = `"disputed-retest-flow-agreement"` · `$["method"]` = `"electrical-safety"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["signed_at"]` = `"2026-09-01T11:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/sample_id`

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-c41d0575e19a39cc0cb7f822d098ed7145db857c68d2545f958709aa58d2ff13--e0410dbba8ae3b2d17513e0b91fd2ccb86ab6e7fa6cb1951541753d3b80a711a"></a>

#### `read.context-test-commission-031519d937b3` / `disputed-retest-flow#agreement`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `sign-from-proposal.testing-offerContractTestCommission` · `POST /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **入口资格** 从 `disputed-retest-flow#agreement#discover` 提供的当前关系 `ev:sign-test-commission` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow#agreement#discover`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal`
- **响应中不可用的关系** `ev:request-lab-test` · `ev:request-report-delivery` · `ev:request-retest` · `ev:request-sample-handoff`
- **详情读取** `GET /test-commissions/{contractId}`
- **可读取的响应事实** `$["id"]` = `"disputed-retest-flow-agreement"` · `$["method"]` = `"electrical-safety"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["signed_at"]` = `"2026-09-01T11:00:00Z"`

<a id="cap-write-sign-fa194860-eeb4-501e-a089-e48a5-987c64c633821994d724e980554e74fb06dbf3c7c4071b2db8fe28785b4ddce8--interaction-c41d0575e19a39cc0cb7f822d098ed7145db857c68d2545f958709aa58d2ff13--9c1c72191f142d6ace544581bdf97aa60e6cec271c18504c91d1fe2614f8756d"></a>

#### `read.context-testing-qualification-031519d937b3` / `disputed-retest-flow#agreement`

- **执行角色** `b6f439f4-a624-51d1-a03a-7982725382e6`
- **入口操作** `sign-from-proposal.testing-offerContractTestCommission` · `POST /testing-inquiries/{inquiryId}/testing-offer/test-commissions`
- **入口资格** 从 `disputed-retest-flow#agreement#discover` 提供的当前关系 `ev:sign-test-commission` 进入
- **场景前置** `disputed-retest-flow-testing-qualification#offer` · `disputed-retest-flow#agreement#discover`
- **资源绑定** `inquiryId` 来自 `disputed-retest-flow_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal`
- **响应中不可用的关系** `ev:request-lab-test` · `ev:request-report-delivery` · `ev:request-retest` · `ev:request-sample-handoff`
- **详情读取** `GET /test-commissions/{contractId}`
- **可读取的响应事实** `$["id"]` = `"disputed-retest-flow-agreement"` · `$["method"]` = `"electrical-safety"` · `$["sample_id"]` = `"fixture-unit-2030"` · `$["signed_at"]` = `"2026-09-01T11:00:00Z"`

## 计划缺口

- Service discovery has no separate domain implementation.
