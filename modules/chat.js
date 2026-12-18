import {networking_host_t  } from "../networking/host.js"  ;
import {networking_client_t} from "../networking/client.js";

export class module_chat_t 
	{
	constructor(username, networking_client_or_host, messages_evaluator)
		{
		this.chat_history = document.getElementById("chat_history");
		this.chat_input   = document.getElementById("chat_input"  );
		this.username = username;
		
		if(this.chat_history === null)
			{
			console.error("Critical error: Page is missing the chat_history div");
			}
		if(this.chat_input === null)
			{
			console.error("Critical error: Page is missing the chat_input div");
			}
			
		chat_input.addEventListener("keydown", (event) => 
			{				
			if (event.key !== "Enter") { return; }

			const text = chat_input.value.trim();
			if (!text) { return; }

			const packet = 
				{
				type: "chat_message",
				data:
					{
					username: username,
					text: text
					}
				};
			
			if(networking_client_or_host instanceof networking_host_t)//The host.html user
				{
				networking_client_or_host.send_to_clients(packet);
				}
			else if(networking_client_or_host instanceof networking_client_t) //The client.html user
				{
				networking_client_or_host.send_to_host(packet); 
				}
				
			chat_input.value = "";
			});
			
		messages_evaluator.append(function(packet, context)
			{
			if(packet.type === "chat_message")
				{
				context.append(packet.data);
				}
			}, this);
		}
		
	append(chat_message_data)
		{
		const chat_message_div = document.createElement("div");
		chat_message_div.classList.add("chat_box");
		
		chat_message_div.textContent = chat_message_data.username + ": " + chat_message_data.text;
		this.chat_history.appendChild(chat_message_div);
		};
		
	}