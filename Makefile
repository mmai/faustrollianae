dev:
	npx webpack serve --mode development

clean:
	rm -rf dist/*

build: clean
	npx webpack --mode production
	mkdir dist/node_modules
	cp -R node_modules/sw-toolbox dist/node_modules
	mkdir -p dist/node_modules/material-design-lite/dist
	cp node_modules/material-design-lite/material.min.js dist/node_modules/material-design-lite/
	cp node_modules/material-design-lite/dist/material.indigo-pink.min.css dist/node_modules/material-design-lite/dist/
	cp service-worker.js dist/
	cp index.html dist/
	cp manifest.json dist/
	cp favicon.png dist/
	cp -R img dist/
	touch dist/.nojekyll

buildtest: build
	cd dist && python3 -m http.server

publish:
	rsync -av dist/ gh-pages/
	cd gh-pages; \
	  git add -A .; \
	  git commit -am"update pages";\
	  git push origin gh-pages

