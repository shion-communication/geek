class PromptsController < ApplicationController

  PROMPTS = {
    "daily" => {
      name: "日常",
      prompts: [
        "最近あった嬉しかったことは？",
        "休日は何をして過ごすことが多い？",
        "最近ハマっていることは？"
      ]
    },

    "favorite" => {
      name: "好きなモノ",
      prompts: [
        "好きな食べ物は？",
        "好きな映画やアニメは？",
        "今一番欲しいものは？"
      ]
    },

    "love" => {
      name: "恋愛",
      prompts: [
        "理想のデートは？",
        "好きなタイプは？",
        "恋人にされて嬉しいことは？"
      ]
    },

    "school" => {
      name: "仕事・学校",
      prompts: [
        "学校や仕事で頑張っていることは？",
        "将来やってみたい仕事は？",
        "これまでで一番印象に残っている授業は？"
      ]
    },

    "deep" => {
      name: "深い話",
      prompts: [
        "自分にとって幸せとは？",
        "人生で大切にしていることは？",
        "今までの人生で一番成長した経験は？"
      ]
    }
  }.freeze

  def index
    @categories = PROMPTS
  end

  def show
    category = PROMPTS[params[:category]]

    if category.nil?
      redirect_to prompts_path, alert: "カテゴリーが見つかりません"
      return
    end

    @category_name = category[:name]
    @prompts = category[:prompts]
  end

end