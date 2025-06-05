# Actions:
#     - APIEndpoint: http://localhost:8000/push_notification
#       APIPayload:
#         key: EvemtEmiitted
#       Bytecode: NA
#       ChainID: "80000"
#       EncodedABI: NA
#       Metadata: NA
#       Name: NFT_updated
#       RetriesUntilSuccess: 5
#       TargetContract: dynamic-nft
#       TargetFunction: NA
#       TargetParams:
#       TokenStandard: NA
#       Type: post
#     # - APIEndpoint: 
#     #   APIPayload:
#     #   Bytecode: NA
#     #   ChainID: "80000"
#     #   EncodedABI: NA
#     #   Metadata: NA
#     #   Name: update_nft
#     #   RetriesUntilSuccess: 5
#     #   TargetContract: dynamic-nft
#     #   TargetFunction: UpdateNFT
#     #   TargetParams:
#     #     - re.event("from"\s*:\s*"([^"]+)"\s*,\s*"points"\s*:\s*"([^"]+)")
#     #   TokenStandard: ERC20
#     #   Type: call
# Config:
#     "80000": https://kalp_airflow_url/v3/your-project-id
# Execution:
#     Mode: parallel
# Name: dynamic-nft-upgrade-10
# Trigger:
#     ActionStatusNotificationPOSTURL: http://localhost:6000/action_status_notification
#     ExecuteAfter: b22455039
#     ExpiresIn: 1750696603
#     Meta: NA
#     RecurringChainID: "80000"
#     RecurringEventFilter:
#         regex: hello12323
#     RecurringEventName: AddPoints
#     RecurringSourceContract: dynamic-nft
#     RepeatEvery: event
#     TriggerChainID: "80002"
#     TriggerEventFilter:
#         regex: hello123233456yuio
#     TriggerEventSignature: AddPoints(string,string)
#     TriggerSourceContract: dynamic-nft
#     WorkflowGasLimit: NA







Actions:
    - APIEndpoint: http://localhost:8001/push_notification
      APIPayload:
        key: re.event("from"\s*:\s*"([^"]+)")
      Bytecode: NA
      ChainID: "80000"
      EncodedABI: NA
      Metadata: NA
      Name: push_notification
      RetriesUntilSuccess: 5
      TargetContract: klp-f02611a93e-cc
      TargetFunction: NA
      TargetParams:
        - re.event()
      TokenStandard: NA
      Type: post
Config:
    "80000": https://kalp_airflow_url/v3/your-project-id
Execution:
    Mode: parallel
Name: Gini_Notification_Transfer_10
Trigger:
    ActionStatusNotificationPOSTURL: http://localhost:6000/action_status_notification
    ExecuteAfter: event
    ExpiresIn: 1750696603
    Meta: NA
    RecurringChainID: "80000"
    RecurringEventFilter:
        regex: hello12323
    RecurringEventName: Transfer
    RecurringSourceContract: klp-f02611a93e-cc
    RepeatEvery: event
    TriggerChainID: "80002"
    TriggerEventFilter:
        regex: hello123233456yuio
    TriggerEventSignature: Transfer(string,string)
    TriggerSourceContract: klp-f02611a93e-cc
    WorkflowGasLimit: NA




Actions:
    - APIEndpoint: http://localhost:8001/push_notification
      APIPayload:
        key: re.event()
      Bytecode: NA
      ChainID: "80002"
      EncodedABI: NA
      Metadata: NA
      Name: push_notification
      RetriesUntilSuccess: 5
      TargetContract: 0xA1B2C3D4E5F60718293A4BCD5E6F7890ABCD1234
      TargetFunction: NA
      TargetParams:
      TokenStandard: NA
      Type: post
Config:
    "80002": https://mainnet.infura.io/v3/your-project-id
Execution:
    Mode: parallel
Name: rubaroo_notification_13
Trigger:
    ActionStatusNotificationPOSTURL: http://localhost:6000/action_status_notification
    ExecuteAfter: event
    ExpiresIn: 1750696603
    Meta: NA
    RecurringChainID: "80002"
    RecurringEventFilter:
        regex: hello12323
    RecurringEventName: PushNotification
    RecurringSourceContract: 0xA1B2C3D4E5F60718293A4BCD5E6F7890ABCD1234
    RepeatEvery: event
    TriggerChainID: "80002"
    TriggerEventFilter:
        regex: hello123233456yuio
    TriggerEventSignature: PushNotification
    TriggerSourceContract: 0xA1B2C3D4E5F60718293A4BCD5E6F7890ABCD1234
    WorkflowGasLimit: NA