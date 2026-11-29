BUCKET=lazizbek-prod-website
REGION=eu-east-1

# assets: long cache
aws s3 sync ./out "s3://$BUCKET/" --delete \
  --exclude "index.html" \
  --cache-control "public,max-age=31536000,immutable"

# index.html: no-cache
aws s3 cp ./out/index.html "s3://$BUCKET/index.html" \
  --cache-control "no-cache,no-store,must-revalidate" \
  --content-type "text/html"
