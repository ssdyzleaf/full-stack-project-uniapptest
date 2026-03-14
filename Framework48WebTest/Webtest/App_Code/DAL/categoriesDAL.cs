using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Text;
using cf.Model;

namespace cf.DAL
{
    /// <summary>
    /// categories 数据访问类
    /// </summary>
    public class categoriesDAL
    {
        /// <summary>
        /// 添加一条记录
        /// </summary>
        /// <param name="model">categories模型对象</param>
        /// <returns>新添加记录的主键值</returns>
        public int Add(categoriesModel model)
        {
            if (model == null)
            {
                throw new ArgumentNullException("model");
            }

            StringBuilder strSql = new StringBuilder();
            strSql.Append("insert into categories(");
            strSql.Append("name,description,parent_id,sort_order,created_at,updated_at)");
            strSql.Append(" values (");
            strSql.Append("@name,@description,@parent_id,@sort_order,@created_at,@updated_at)");
            strSql.Append(";select @@IDENTITY");

            SqlParameter[] parameters = {
                new SqlParameter("@name", SqlDbType.NVarChar,100),
                new SqlParameter("@description", SqlDbType.NVarChar,500),
                new SqlParameter("@parent_id", SqlDbType.Int),
                new SqlParameter("@sort_order", SqlDbType.Int),
                new SqlParameter("@created_at", SqlDbType.DateTime),
                new SqlParameter("@updated_at", SqlDbType.DateTime),
            };

            parameters[0].Value = model.name;
            parameters[1].Value = model.description;
            parameters[2].Value = model.parent_id;
            parameters[3].Value = model.sort_order;
            parameters[4].Value = model.created_at;
            parameters[5].Value = model.updated_at;

            object obj = DbHelperSQL_SSDYZ.ExecuteSqlWithIdentity(strSql.ToString(), parameters);
            if (obj == null)
            {
                return default(int);
            }
            else
            {
                return (int)Convert.ChangeType(obj, typeof(int));
            }
        
        }
        /// <summary>
        /// 更新一条记录
        /// </summary>
        /// <param name="model">categories模型对象</param>
        /// <returns>是否更新成功</returns>
        public bool Update(categoriesModel model)
        {
            if (model == null)
            {
                throw new ArgumentNullException("model");
            }

            string sql = @"UPDATE categories SET name = @name,description = @description,parent_id = @parent_id,sort_order = @sort_order,created_at = @created_at,updated_at = @updated_at WHERE id = @id";

            SqlParameter[] parameters = {
                new SqlParameter("@name", SqlDbType.NVarChar,100),
                new SqlParameter("@description", SqlDbType.NVarChar,500),
                new SqlParameter("@parent_id", SqlDbType.Int),
                new SqlParameter("@sort_order", SqlDbType.Int),
                new SqlParameter("@created_at", SqlDbType.DateTime),
                new SqlParameter("@updated_at", SqlDbType.DateTime),
                new SqlParameter("@id", SqlDbType.Int)
            };

            parameters[0].Value = model.name;
            parameters[1].Value = model.description;
            parameters[2].Value = model.parent_id;
            parameters[3].Value = model.sort_order;
            parameters[4].Value = model.created_at;
            parameters[5].Value = model.updated_at;
            parameters[6].Value = model.id;

            int result = DbHelperSQL_SSDYZ.ExecuteSql(sql, parameters);
            return result > 0;
        
        }

        /// <summary>
        /// 删除一条记录
        /// </summary>
        /// <param name='id'>主键值</param>
        /// <returns>是否删除成功</returns>
        public bool Delete(int id)
        {
            string sql = @"DELETE FROM categories WHERE id = @id";

            SqlParameter parameter = new SqlParameter("@id", SqlDbType.Int);

            parameter.Value = id;

            int result = DbHelperSQL_SSDYZ.ExecuteSql(sql, parameter);
            return result > 0;
        
        }

        /// <summary>
        /// 根据主键列表批量删除记录
        /// </summary>
        /// <param name='ids'>主键列表，格式为逗号分隔的字符串（如：1,2,3,4）</param>
        /// <returns>是否删除成功</returns>
        public bool DeleteList(string ids)
        {
            if (string.IsNullOrEmpty(ids))
            {
                throw new ArgumentNullException("ids");
            }

            // 分割主键列表
            string[] idArray = ids.Split(new char[] { ',' }, StringSplitOptions.RemoveEmptyEntries);
            if (idArray.Length == 0)
            {
                return false;
            }

            StringBuilder sqlBuilder = new StringBuilder();
            List<SqlParameter> parameters = new List<SqlParameter>();

            sqlBuilder.Append("DELETE FROM categories WHERE id IN (");

            // 构建参数化查询
            for (int i = 0; i < idArray.Length; i++)
            {
                string paramName = "@id{i}";

                sqlBuilder.Append(paramName);
                
                // 根据主键类型处理参数
                int intValue;
                if (int.TryParse(idArray[i], out intValue))
                {
                    parameters.Add(new SqlParameter(paramName, SqlDbType.Int) { Value = intValue });
                }
                
                if (i < idArray.Length - 1)
                {
                    sqlBuilder.Append(", ");
                }
            }
            
            sqlBuilder.Append(")");

            int result = DbHelperSQL_SSDYZ.ExecuteSql(sqlBuilder.ToString(), parameters.ToArray());
            return result > 0;
        }

        /// <summary>
        /// 根据主键获取模型对象
        /// </summary>
        /// <param name='id'>主键值</param>
        /// <returns>categories模型对象</returns>
        public categoriesModel GetModel(int id)
        {
            string sql = @"SELECT TOP 1 * FROM categories WHERE id = @id";

            SqlParameter parameter = new SqlParameter("@id", SqlDbType.Int);

            parameter.Value = id;

            DataTable dt = DbHelperSQL_SSDYZ.Query(sql, parameter);
            if (dt.Rows.Count > 0)
            {
                return DataTableToList(dt)[0];
            }
            else
            {
                return null;
            }
        
        }

        /// <summary>
        /// 获取所有记录列表
        /// </summary>
        /// <returns>categories模型对象列表</returns>
        public List<categoriesModel> GetList()
        {
            string sql = @"SELECT * FROM categories";

            DataTable dt = DbHelperSQL_SSDYZ.Query(sql);
            return DataTableToList(dt);
        
        }

        /// <summary>
        /// 根据条件和排序获取记录列表
        /// </summary>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <param name="filedOrder">排序条件(注意排序前面不要加ORDER BY)</param>
        /// <returns>categories模型对象列表</returns>
        public List<categoriesModel> GetList(string strWhere, string filedOrder)
        {
            string sql = @"SELECT * FROM categories";
            if (!string.IsNullOrEmpty(strWhere))
            {
                sql += " WHERE " + strWhere;
            }
            if (!string.IsNullOrEmpty(filedOrder))
            {
                sql += " ORDER BY " + filedOrder;
            }

            DataTable dt = DbHelperSQL_SSDYZ.Query(sql);
            return DataTableToList(dt);
        
        }

        /// <summary>
        /// 根据Top、条件和排序获取记录列表
        /// </summary>
        /// <param name="Top">返回记录数(0表示返回所有记录)</param>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <param name="filedOrder">排序条件(注意排序前面不要加ORDER BY)</param>
        /// <returns>categories模型对象列表</returns>
        public List<categoriesModel> GetList(int Top, string strWhere, string filedOrder)
        {
            string sql = "SELECT ";

            if (Top > 0)
            {
                sql += "TOP " + Top;

            }
            sql += " * FROM categories";

            if (!string.IsNullOrEmpty(strWhere))
            {
                sql += " WHERE " + strWhere;

            }
            if (!string.IsNullOrEmpty(filedOrder))
            {
                sql += " ORDER BY " + filedOrder;

            }

            DataTable dt = DbHelperSQL_SSDYZ.Query(sql);
            return DataTableToList(dt);
        
        }

        /// <summary>
        /// 获取记录总数
        /// </summary>
        /// <returns>记录总数</returns>
        public int GetCount()
        {
            string sql = @"SELECT COUNT(1) FROM categories";

            object obj = DbHelperSQL_SSDYZ.ExecuteScalar(sql);
            if (obj == null)
            {
                return 0;
            }
            else
            {
                return Convert.ToInt32(obj);
            }
        
        }

        /// <summary>
        /// 根据条件获取记录总数
        /// </summary>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <returns>记录总数</returns>
        public int GetCount(string strWhere)
        {
            string sql = @"SELECT COUNT(1) FROM categories";
            if (!string.IsNullOrEmpty(strWhere))
            {
                sql += " WHERE " + strWhere;
            }

            object obj = DbHelperSQL_SSDYZ.ExecuteScalar(sql);
            if (obj == null)
            {
                return 0;
            }
            else
            {
                return Convert.ToInt32(obj);
            }
        
        }

        /// <summary>
        /// 得到最大ID
        /// </summary>
        /// <returns>最大ID</returns>
        public int GetMaxId()
        {
            return DbHelperSQL_SSDYZ.GetMaxID("id", "categories");
        }

        /// <summary>
        /// 是否存在该记录
        /// </summary>
        /// <param name="id">主键ID</param>
        /// <returns>是否存在</returns>
        public bool Exists(int id)
        {
            StringBuilder strSql = new StringBuilder();
            strSql.Append("select count(1) from categories");
            strSql.Append(" where id=@id");
            SqlParameter[] parameters = {
                new SqlParameter("@id", SqlDbType.Int, 4)
            };
            parameters[0].Value = id;

            return DbHelperSQL_SSDYZ.Exists(strSql.ToString(), parameters);
        }

        /// <summary>
        /// 将DataTable转换为List对象
        /// </summary>
        /// <param name="dt">DataTable对象</param>
        /// <returns>List对象</returns>
        private List<categoriesModel> DataTableToList(DataTable dt)
        {
            List<categoriesModel> list = new List<categoriesModel>();
            foreach (DataRow row in dt.Rows)
            {
                list.Add(DataRowToModel(row));
            }
            return list;
        }

        /// <summary>
        /// 将DataRow转换为Model对象
        /// </summary>
        /// <param name="row">DataRow对象</param>
        /// <returns>Model对象</returns>
        private categoriesModel DataRowToModel(DataRow row)
        {
            categoriesModel model = new categoriesModel();
            foreach (DataColumn column in row.Table.Columns)
            {
                if (row[column] != DBNull.Value)
                {
                    System.Reflection.PropertyInfo property = model.GetType().GetProperty(column.ColumnName);
                    if (property != null)
                    {
                        property.SetValue(model, row[column], null);
                    }
                }
            }
            return model;
        }

        /// <summary>
        /// 分页获取数据列表
        /// </summary>
        /// <param name="PageSize">每页记录数</param>
        /// <param name="PageIndex">当前页码</param>
        /// <param name="strWhere">查询条件(注意条件前面不要加WHERE)</param>
        /// <param name="order">排序条件(注意排序前面不要加ORDER BY)</param>
        /// <returns>categories模型对象列表</returns>
        public List<categoriesModel> GetListByPage(int PageSize, int PageIndex, string strWhere, string order)
        {
            SqlParameter[] parameters = {
                    new SqlParameter("@tblName", SqlDbType.VarChar, 255),
                    new SqlParameter("@fldName", SqlDbType.VarChar, 255),
                    new SqlParameter("@PageSize", SqlDbType.Int),
                    new SqlParameter("@PageIndex", SqlDbType.Int),
                    new SqlParameter("@strOrder", SqlDbType.VarChar,500),
                    new SqlParameter("@strWhere", SqlDbType.VarChar,2000),
                    };
            parameters[0].Value = "categories";
            parameters[1].Value = "*";
            parameters[2].Value = PageSize;
            parameters[3].Value = PageIndex;
            parameters[4].Value = order;
            parameters[5].Value = strWhere;

            // 执行存储过程并获取结果
            DataSet ds = DbHelperSQL_SSDYZ.RunProcedure("sp_ListPages", parameters, "ds");

            // 将结果转换为模型列表
            return DataTableToList(ds.Tables[0]);
        
        }

    
    }
}
