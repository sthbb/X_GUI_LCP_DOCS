#!/bin/bash 
set -e

#服务器地址
SERVER_ADDR=192.168.1.168
#服务器端口
SERVER_PORT=22
#服务器用户名
SERVER_UNAME=root
#服务器密码
SERVER_PWD=qwe#1234
#部署的目录
DEPLOY_PATH=/home/eap/lcp_docs/www
#程序目录名
WEB_DIR=lcp_docs
#WEB生成结果目录
DIST_OUTDIR=../publish/www/$WEB_DIR

#PLINK.exe
PLINK=../tools/ci/plink.exe
#PSCP.exe
PSCP=../tools/ci/pscp.exe

#在远程服务器执行指令
function REMOTE_CMD {
  echo ${1}>tmpcmd.txt
  echo y | $PLINK -C -P $SERVER_PORT -pw $SERVER_PWD -ssh $SERVER_UNAME@$SERVER_ADDR -m ./tmpcmd.txt
  rm ./tmpcmd.txt
}

#拷贝到远程
function COPY_TO_REMOTE {
  echo y | $PSCP -P $SERVER_PORT -pw $SERVER_PWD -r -ssh $1 $SERVER_UNAME@$SERVER_ADDR:$2
}


#高亮打印
function LIGHT_PRINT { 
 echo -e "\033[32m ${1} \033[0m"
}



#删除本地前端编译后的目录
rm -rf $DIST_OUTDIR
LIGHT_PRINT "已清除上次编译结果"

#本地构建发布#
npm run docs:build
LIGHT_PRINT "本地前端构建完毕"

#停止服务
REMOTE_CMD "systemctl stop nginx"
LIGHT_PRINT "服务已停止"


#删除远程服务的目录
REMOTE_CMD "rm -rf ${DEPLOY_PATH}/${WEB_DIR}"
LIGHT_PRINT "${DEPLOY_PATH}/${WEB_DIR}前端远程目录已删除"


#将本地文件拷贝到远程服务
COPY_TO_REMOTE $DIST_OUTDIR  $DEPLOY_PATH
LIGHT_PRINT "已将前端生成结果上传至服务器"


#开启服务
REMOTE_CMD "systemctl start nginx"
LIGHT_PRINT "服务已开启"


#重启服务
#REMOTE_CMD "systemctl restart ec3i"
#LIGHT_PRINT "服务已重启"


LIGHT_PRINT "${SERVER_ADDR}前端已发布完毕"