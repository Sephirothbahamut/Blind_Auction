import {load_modules   } from "../modules_loader.js"       ;
import {module_error_t } from "../modules/error.js"        ;
import {module_chat_t  } from "../modules/chat.js"         ;
import {content_table_t} from "../modules/content_table.js";

import {messages_evaluator_t} from "../networking/common.js";
import {networking_host_t   } from "../networking/host.js"  ;

await load_modules();


const module_error = new module_error_t();

const connection_link_box = document.getElementById("connection_link_box");

const messages_evaluator = new messages_evaluator_t();
messages_evaluator.append(function message_evaluation_callback(message)
	{
	console.log(message);
	});

const networking_host = new networking_host_t(connection_link_box, module_error, messages_evaluator);

const module_chat = new module_chat_t("HOST", networking_host, messages_evaluator);

	
	
	
	

let config = null;
let elements = null;
	
	
	
	
const btn_config     = document.getElementById("config");
const btn_elements   = document.getElementById("elements");
const btn_initialize = document.getElementById("initialize");

btn_config.addEventListener('change', (event) => 
	{
	if(event.target.files.length !== 1) 
		{
		module_error.append("Selected zero or more than one config files.");
		return;
		}
	const file = event.target.files[0];
	
	var reader = new FileReader();
	reader.onload = function (e) 
		{
		try
			{
			config = JSON.parse(e.target.result);
			btn_config  .disabled = true ;
			btn_elements.disabled = false;
			}
		catch(exception) 
			{
			module_error.append(exception);
			}
		
		};
	reader.readAsText(file);
	});
	
btn_elements.addEventListener('change', (event) => 
	{
	if(event.target.files.length !== 1) 
		{
		module_error.append("Selected zero or more than one elements files.");
		return;
		}
	const file = event.target.files[0];
	
	var reader = new FileReader();
	reader.onload = function (e) 
		{
		try
			{
			elements = JSON.parse(e.target.result);
			btn_elements  .disabled = true ;
			btn_initialize.disabled = false;
			}
		catch(exception) 
			{
			module_error.append(exception);
			}
		
		};
	reader.readAsText(file);
	});
btn_initialize.addEventListener("click", () => 
	{
	networking_host.initialize();
	});