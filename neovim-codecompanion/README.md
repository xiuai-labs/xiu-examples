# CodeCompanion.nvim Adapter for XiuAI

Minimal HTTP adapter extending `openai_compatible` for [CodeCompanion.nvim](https://github.com/olimorris/codecompanion.nvim) to access Claude, GPT, Gemini, DeepSeek, Qwen, GLM, and Kimi models via [XiuAI](https://xiu.ai/).

## Setup

1. Export your XiuAI API key:
```bash
export XIUAI_API_KEY="__YOUR_XIUAI_API_KEY__"
```

2. Add the `xiuai` adapter in your Neovim configuration:
```lua
require("codecompanion").setup({
  adapters = {
    http = {
      xiuai = function()
        return require("codecompanion.adapters").extend("openai_compatible", {
          name = "xiuai",
          formatted_name = "XiuAI",
          env = {
            url = "https://router-api.xiu.ai",
            api_key = "XIUAI_API_KEY",
            chat_url = "/v1/chat/completions",
            models_endpoint = "/v1/models",
          },
          schema = {
            model = {
              default = "claude-sonnet-4-6",
            },
          },
        })
      end,
    },
  },
  strategies = {
    chat = { adapter = "xiuai" },
    inline = { adapter = "xiuai" },
  },
})
```

Live model IDs & pricing: https://xiu.ai/pricing  
Integration docs: https://docs.xiu.ai/en/router/integrations/
