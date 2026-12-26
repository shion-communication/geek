class TweetsController < ApplicationController
  # 投稿一覧
  def index
    @tweets = Tweet.all

    search = params[:search]

    if search.present?
       @tweets = @tweets.where("body LIKE ? OR title LIKE ? OR name LIKE ?", 
      "%#{params[:search]}%",
      "%#{params[:search]}%",
      "%#{params[:search]}%")
    end

    if params[:tag_ids]
      @tweets = []
      params[:tag_ids].each do |key, value|      
        @tweets += Tag.find_by(name: key).tweets if value == "1"
      end
      @tweets.uniq!
    end

    if params[:tag]
      Tag.create(name: params[:tag])
    end
  end

 # 投稿一覧ページ
def list
  @tweets = Tweet.all
  @tags = Tag.all

  # キーワード検索
  if params[:search].present?
    word = "%#{params[:search]}%"
    @tweets = @tweets.where(
      "body LIKE ? OR title LIKE ? OR name LIKE ?",
      word, word, word
    )
  end

  # タグ検索
  if params[:tag_ids].present?
    selected_tags = params[:tag_ids]
      .select { |key, value| value == "1" }
      .keys

    if selected_tags.any?
      @tweets = @tweets.joins(:tags)
                       .where(tags: { name: selected_tags })
                       .distinct
    end
  end

  # タグ追加
  if params[:tag].present?
    Tag.find_or_create_by(name: params[:tag].strip)
    redirect_to list_tweets_path
    return
  end
end
  # 新規投稿フォーム
  def new
    @tweet = Tweet.new
  end

  # 投稿の保存
  def create
    @tweet = Tweet.new(tweet_params)

    if @tweet.save
      redirect_to @tweet, notice: "投稿しました！"
    else
      render :new, status: :unprocessable_entity
    end
  end

  # 投稿詳細
  def show
    @tweet = Tweet.find(params[:id])
  end

  # 編集フォーム
  def edit
    @tweet = Tweet.find(params[:id])
  end

  # 投稿の更新
  def update
    @tweet = Tweet.find(params[:id])

    if @tweet.update(tweet_params)
      redirect_to @tweet, notice: "投稿を更新しました！"
    else
      render :edit, status: :unprocessable_entity
    end
  end

  # 投稿の削除
  def destroy
    @tweet = Tweet.find(params[:id])
    @tweet.destroy

    redirect_to tweets_path, notice: "投稿を削除しました！"
  end

  private

  def tweet_params
    params.require(:tweet).permit(:title, :body, :name, tag_ids: [])
  end

  
end
