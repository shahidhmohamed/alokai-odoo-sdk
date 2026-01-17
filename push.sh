set -e
VER=v0.0.38
REPO=mohamedshahidh
NAME=store-front
docker build -f Dockerfile.ssr . --tag $REPO/$NAME:$VER --platform linux/amd64,linux/arm64 && docker push $REPO/$NAME:$VER
echo $REPO/$NAME:$VER
