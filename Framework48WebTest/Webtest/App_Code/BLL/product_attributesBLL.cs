using System;
using System.Collections.Generic;
using cf.Model;
using cf.DAL;

namespace cf.BLL
{
    /// <summary>
    /// product_attributes 业务逻辑类
    /// </summary>
    public class product_attributesBLL
    {
        private readonly product_attributesDAL dal = new product_attributesDAL();

        /// <summary>
        /// 添加一条记录
        /// </summary>
        /// <param name="model">product_attributes模型对象</param>
        /// <returns>新添加记录的主键值</returns>
        public int Add(product_attributesModel model)
        {
            if (model == null)
            {
                throw new ArgumentNullException("model");
            }

            try
            {
                return dal.Add(model);
            }
            catch (Exception ex)
            {
                throw new Exception("添加product_attributes记录失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 更新一条记录
        /// </summary>
        /// <param name="model">product_attributes模型对象</param>
        /// <returns>是否更新成功</returns>
        public bool Update(product_attributesModel model)
        {
            if (model == null)
            {
                throw new ArgumentNullException("model");
            }

            try
            {
                return dal.Update(model);
            }
            catch (Exception ex)
            {
                throw new Exception("更新product_attributes记录失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 删除一条记录
        /// </summary>
        /// <param name="id">主键ID</param>
        /// <returns>是否删除成功</returns>
        public bool Delete(int id)
        {
            try
            {
                return dal.Delete(id);
            }
            catch (Exception ex)
            {
                throw new Exception("删除product_attributes记录失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 根据主键列表批量删除记录
        /// </summary>
        /// <param name="ids">主键列表，格式为逗号分隔的字符串（如：1,2,3,4）</param>
        /// <returns>是否删除成功</returns>
        public bool DeleteList(string ids)
        {
            try
            {
                return dal.DeleteList(ids);
            }
            catch (Exception ex)
            {
                throw new Exception("批量删除product_attributes记录失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 根据ID获取模型
        /// </summary>
        /// <param name="id">主键ID</param>
        /// <returns>product_attributes模型对象</returns>
        public product_attributesModel GetModel(int id)
        {
            try
            {
                return dal.GetModel(id);
            }
            catch (Exception ex)
            {
                throw new Exception("获取product_attributes模型失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 获取所有记录列表
        /// </summary>
        /// <returns>product_attributes模型对象列表</returns>
        public List<product_attributesModel> GetList()
        {
            try
            {
                return dal.GetList();
            }
            catch (Exception ex)
            {
                throw new Exception("获取product_attributes列表失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 根据条件获取记录列表并排序
        /// </summary>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <param name="filedOrder">排序条件(注意条件前面不要加ORDER BY)</param>
        /// <returns>product_attributes模型对象列表</returns>
        public List<product_attributesModel> GetList(string strWhere, string filedOrder)
        {
            try
            {
                return dal.GetList(strWhere, filedOrder);
            }
            catch (Exception ex)
            {
                throw new Exception("获取product_attributes列表失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 获取前N条记录列表并排序
        /// </summary>
        /// <param name="Top">获取记录数量</param>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <param name="filedOrder">排序条件(注意条件前面不要加ORDER BY)</param>
        /// <returns>product_attributes模型对象列表</returns>
        public List<product_attributesModel> GetList(int Top, string strWhere, string filedOrder)
        {
            try
            {
                return dal.GetList(Top, strWhere, filedOrder);
            }
            catch (Exception ex)
            {
                throw new Exception("获取product_attributesTop N列表失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 分页获取数据列表
        /// </summary>
        /// <param name="PageSize">每页记录数</param>
        /// <param name="PageIndex">当前页码</param>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <param name="order">排序条件(注意条件前面不要加ORDER BY)</param>
        /// <returns>product_attributes模型对象列表</returns>
        public List<product_attributesModel> GetListByPage(int PageSize, int PageIndex, string strWhere, string order)
        {
            try
            {
                return dal.GetListByPage(PageSize, PageIndex, strWhere, order);
            }
            catch (Exception ex)
            {
                throw new Exception("分页获取product_attributes列表失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 获取记录总数
        /// </summary>
        /// <param name="strWhere">查询条件</param>
        /// <returns>记录总数</returns>
        public int GetCount(string strWhere = null)
        {
            try
            {
                return dal.GetCount(strWhere);
            }
            catch (Exception ex)
            {
                throw new Exception("获取product_attributes记录数失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 得到最大ID
        /// </summary>
        /// <returns>最大ID</returns>
        public int GetMaxId()
        {
            try
            {
                return dal.GetMaxId();
            }
            catch (Exception ex)
            {
                throw new Exception("获取product_attributes最大ID失败: " + ex.Message, ex);
            }
        }

        /// <summary>
        /// 是否存在该记录
        /// </summary>
        /// <param name="id">主键ID</param>
        /// <returns>是否存在</returns>
        public bool Exists(int id)
        {
            try
            {
                return dal.Exists(id);
            }
            catch (Exception ex)
            {
                throw new Exception("检查product_attributes记录是否存在失败: " + ex.Message, ex);
            }
        }

    }
}
