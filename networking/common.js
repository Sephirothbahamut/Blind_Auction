await import("https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js");

export class messages_evaluator_t
	{
	constructor()
		{
		this.callbacks_with_context = new Array();
		}
		
	call(message)
		{
		for(const callback_with_context of this.callbacks_with_context)
			{
			callback_with_context.callback(message, callback_with_context.context);
			}
		}
		
	append(callback, context)
		{
		this.callbacks_with_context.push({callback: callback, context: context});
		}
	};