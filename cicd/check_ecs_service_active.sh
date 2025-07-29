#!/bin/bash
CONDITION_MET=false
echo 'Checking ECS service status...'
while [ $CONDITION_MET == false ]; do
  STATUS=$(aws ecs describe-services --cluster $1 --services $2 --query "services[0].deployments[?taskDefinition=='$3'].rolloutState | [0]" --output text)
  echo "Status: $STATUS"
  if [ "$STATUS" == "COMPLETED" ]; then
    echo 'New ECS service is active'
    CONDITION_MET=true
  elif [ "$STATUS" == "None" ]; then
    echo 'New ECS service is failed to deploy'
    exit 1
  else
    sleep 10
  fi
done

