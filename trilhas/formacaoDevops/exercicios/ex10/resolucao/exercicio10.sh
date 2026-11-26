jq -r 'select(.level == "ERROR") | .msg' logs.jsonl
