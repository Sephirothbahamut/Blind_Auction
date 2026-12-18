export async function load_modules()
	{
	const elements = document.querySelectorAll('.html_module');
	for(const element of elements)
		{
		const module_path = element.getAttribute("path");
		
		await fetch(module_path).then(function (response) 
			{
			if (response.ok) 
				{
				return response.text();
				}
			throw response;
			})
		.then(function (text) 
			{
			console.log(text);
			
			element.innerHTML += text;
			});
		}
	}