class PerfumesController < ApplicationController
  def index
  end

  def new
    @perfume = Perfume.new
  end

  def show
    @perfume = Perfume.find_by(id: params[:id])

    scores = {
      "ゆったり対話タイプ" => 0,
      "質問きっかけタイプ" => 0,
      "共同体験タイプ" => 0,
      "お酒が会話の後押しタイプ" => 0
    }

    # Q1
    if ["1", "2"].include?(@perfume.question1)
      scores["お酒が会話の後押しタイプ"] += 1
    else
      scores["ゆったり対話タイプ"] += 1
    end

    # Q2
    if ["1", "2"].include?(@perfume.question2)
      scores["ゆったり対話タイプ"] += 1
    else
      scores["質問きっかけタイプ"] += 1
    end

    # Q3
    case @perfume.question3
    when "1"
      scores["ゆったり対話タイプ"] += 1
    when "2"
      scores["共同体験タイプ"] += 1
    when "3"
      scores["質問きっかけタイプ"] += 1
    when "4"
      scores["お酒が会話の後押しタイプ"] += 1
    end

    # Q4
    if ["1", "2"].include?(@perfume.question4)
      scores["共同体験タイプ"] += 1
    else
      scores["共同体験タイプ"] += 2
    end

    # Q5
    case @perfume.question5
    when "1", "2"
      scores["質問きっかけタイプ"] += 1
    when "3"
      scores["共同体験タイプ"] += 1
    when "4"
      scores["ゆったり対話タイプ"] += 1
    when "5"
      scores["お酒が会話の後押しタイプ"] += 1
    end

    # 最も点数の高いタイプを診断結果にする
    @result_type = scores.max_by { |type, score| score }[0]
  end

  def create
    perfume = Perfume.new(perfume_params)

    if perfume.save
      flash[:notice] = "診断が完了しました"
      redirect_to perfume_path(perfume.id)
    else
      redirect_to new_perfume_path
    end
  end

  private

  def perfume_params
    params.require(:perfume).permit(
      :question1,
      :question2,
      :question3,
      :question4,
      :question5
    )
  end
end