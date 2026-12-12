Rails.application.routes.draw do
  get "prompts", to: "prompts#index", as: "prompts"

  resources :tweets

  get "up" => "rails/health#show", as: :rails_health_check

  get "prompts/:category", to: "prompts#show", as: "prompt"

  resources :perfumes

  root "tweets#index"
end