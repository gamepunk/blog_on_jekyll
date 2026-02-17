require "json"
require "date"
require "fileutils"

INPUT  = "posts.json"
OUTPUT = "_posts"

FileUtils.mkdir_p(OUTPUT)

posts = JSON.parse(File.read(INPUT))

posts.each do |post|
  slug  = post["slug"]
  title = post["title"]
  image = post["image"]
  category = post["category"]&.downcase

  date = Date.parse(post["date"])
  filename = "#{date}-#{slug}.md"
  path = File.join(OUTPUT, filename)

  front_matter = <<~YAML
    ---
    layout: post
    title: '#{title}'
    category: #{category}
    image: #{image}
    created: #{date}
    updated: #{date}
    published: true
    reading: #{post["reading_time"]}
    ---
  YAML

  body = <<~MD

    <!--
    TODO:
    - 在这里粘贴原始正文内容
    - 或后续用脚本继续补全
    -->

  MD

  File.write(path, front_matter + body)

  puts "✔ created #{path}"
end