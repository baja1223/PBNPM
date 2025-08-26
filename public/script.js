(function() {
	'use strict';

	function byId(id) {
		return document.getElementById(id);
	}

	function renderPackageInfo(pkg) {
		var container = byId('pkg-info');
		if (!container) return;
		container.innerHTML = '';

		var title = document.createElement('h4');
		title.textContent = 'package.json info';
		container.appendChild(title);

		var list = document.createElement('ul');
		list.style.listStyleType = 'disc';
		list.style.textAlign = 'left';
		list.style.display = 'inline-block';

		function addItem(label, value) {
			var li = document.createElement('li');
			li.textContent = label + ': ' + value;
			list.appendChild(li);
		}

		addItem('name', pkg.name || '(none)');
		var deps = pkg.dependencies ? Object.keys(pkg.dependencies).join(', ') : '(none)';
		addItem('dependencies', deps);
		container.appendChild(list);
	}

	function loadPackage() {
		fetch('/_api/package.json', { headers: { 'accept': 'text/plain' }})
			.then(function(res) { return res.text(); })
			.then(function(txt) {
				try {
					var pkg = JSON.parse(txt);
					renderPackageInfo(pkg);
				} catch (e) {
					byId('pkg-info').textContent = 'Failed to parse package.json';
				}
			})
			.catch(function(err) {
				byId('pkg-info').textContent = 'Error loading: ' + err.message;
			});
	}

	document.addEventListener('DOMContentLoaded', function() {
		var btn = byId('load-pkg');
		if (btn) btn.addEventListener('click', loadPackage);
	});
})();