const escapeHTML = (unsaveString) => {
	return unsaveString
		.replaceAll(/&/g, '&amp;')
		.replaceAll(/</g, '&lt;')
		.replaceAll(/>/g, '&gt;')
		.replaceAll(/"/g, '&quot;')
		.replaceAll(/'/g, '&#39;')
}

const escapeRedExp = (unsaveString) => {
	return unsaveString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const highlightCaseInsensitive = (text, query) => {
	const saveText = escapeHTML(text)
	const queryFormatted = query.trim()
	
	if (queryFormatted.length === 0) {
		return saveText
	}
	
	const pattern = new RegExp(escapeRedExp(queryFormatted), 'ig')
	
	return saveText.replace(pattern, `<mark>$&</mark>`)
}