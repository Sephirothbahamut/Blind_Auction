import {load_modules   } from "../modules_loader.js"       ;
import {module_error_t } from "../modules/error.js"        ;
import {module_chat_t  } from "../modules/chat.js"         ;
import {content_table_t} from "../modules/content_table.js";

import {messages_evaluator_t} from "../networking/common.js";
import {networking_client_t } from "../networking/client.js";

await load_modules();


const module_error = new module_error_t();


const messages_evaluator = new messages_evaluator_t();
messages_evaluator.append(function message_evaluation_callback(message)
	{
	console.log(message);
	});
	
const host_id  = new URLSearchParams(window.location.search).get("host");
const username = new URLSearchParams(window.location.search).get("username");

const networking_client = new networking_client_t(host_id, module_error, messages_evaluator);
await networking_client.initialize();

const module_chat = new module_chat_t(username, networking_client, messages_evaluator);

