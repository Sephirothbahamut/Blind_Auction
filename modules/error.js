export class module_error_t
	{
	constructor()
		{
		this.error_box = document.getElementById("error_history");
		if(this.error_box === null)
			{
			console.error("Critical error: Page is missing the error_message div");
			}
		}
		
	append(message)
		{
		const error_message_div = document.createElement("div");
		error_message_div.classList.add("chat_box");
		
		error_message_div.textContent = message;
		this.error_box.appendChild(error_message_div);
		console.error(message);
		};
	}