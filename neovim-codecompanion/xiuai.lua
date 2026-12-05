-- Drop this into your Neovim CodeCompanion.nvim setup:
-- require("codecompanion").setup({
--   adapters = {
--     http = {
--       xiuai = function()
--         return require("codecompanion.adapters").extend("openai_compatible", {
--           name = "xiuai",
--           formatted_name = "XiuAI",
--           env = {
--             url = "https://router-api.xiu.ai",
--             api_key = "XIUAI_API_KEY",
--             chat_url = "/v1/chat/completions",
--             models_endpoint = "/v1/models",
--           },
--           schema = {
--             model = {
--               default = "claude-sonnet-4-6",
--             },
--           },
--         })
--       end,
--     },
--   },
-- })
return {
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
}
