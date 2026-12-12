class AddQuestion5ToPerfumes < ActiveRecord::Migration[8.1]
  def change
    add_column :perfumes, :question5, :string
  end
end
