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
