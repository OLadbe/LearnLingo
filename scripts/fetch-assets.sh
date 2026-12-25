set -e
mkdir -p public
curl -fL -o public/hero.png https://www.figma.com/api/mcp/asset/002f7966-ae07-474d-a461-a4f400c70fcd/2c2379c3ec57d668.png
echo "Saved public/hero.png. Set VITE_HERO_IMAGE=hero.png in .env"
